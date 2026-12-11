import { randomUUID } from 'node:crypto'
import { constants as fsConstants, createWriteStream } from 'node:fs'
import { access, copyFile, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import { MAX_VIDEO_UPLOAD_BYTES, MAX_VIDEO_UPLOAD_LABEL } from './src/data/uploadLimits.js'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const videoDirectory = fileURLToPath(new URL('./public/videos/', import.meta.url))
const uploadManifest = path.join(videoDirectory, 'uploads.json')
const allowedExtensions = new Set(['.mp4', '.m4v', '.mov', '.webm', '.ogv', '.avi', '.mkv', '.mpeg', '.mpg', '.3gp', '.wmv'])

function requestError(message, status = 400) {
  const error = new Error(message)
  error.status = status
  return error
}

function parseFilename(value) {
  if (typeof value !== 'string' || !value || value !== value.trim() || /[<>:"\\/|?*\u0000-\u001f]/.test(value) || /[. ]$/.test(value)) {
    throw requestError('Enter a filename without a folder path or invalid characters.')
  }
  const originalExtension = path.extname(value)
  const extension = originalExtension.toLowerCase()
  const stem = value.slice(0, -originalExtension.length)
  if (!stem || stem === '.' || stem === '..' || !allowedExtensions.has(extension)) {
    throw requestError('The uploaded video must have a supported video file extension.')
  }
  return { stem, extension }
}

function renamedFilename(value, extension) {
  if (typeof value !== 'string') throw requestError('Enter a new filename.')
  const trimmed = value.trim()
  const typedExtension = path.extname(trimmed)
  if (typedExtension && typedExtension.toLowerCase() !== extension) {
    throw requestError(`Keep the existing ${extension} extension.`)
  }
  const stem = typedExtension ? trimmed.slice(0, -typedExtension.length) : trimmed
  if (!stem || stem !== stem.trim() || /[<>:"\\/|?*\u0000-\u001f]/.test(stem) || /[. ]$/.test(stem)) {
    throw requestError('Enter a valid filename.')
  }
  return { stem, filename: `${stem}${extension}` }
}

function sendJson(response, status, value) {
  const body = Buffer.from(JSON.stringify(value))
  response.statusCode = status
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Content-Length', body.length)
  response.setHeader('Cache-Control', 'no-store')
  response.end(body)
}

async function readManifest() {
  try {
    const uploads = JSON.parse(await readFile(uploadManifest, 'utf8'))
    if (!Array.isArray(uploads)) throw new Error('The uploaded-project manifest must contain an array.')
    return uploads
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
}

async function writeManifest(uploads) {
  await mkdir(videoDirectory, { recursive: true })
  const temporary = `${uploadManifest}.${randomUUID()}.tmp`
  try {
    await writeFile(temporary, `${JSON.stringify(uploads, null, 2)}\n`, { flag: 'wx' })
    await rename(temporary, uploadManifest)
  } catch (error) {
    await rm(temporary, { force: true })
    throw error
  }
}

async function readJsonRequest(request) {
  const chunks = []
  let length = 0
  for await (const chunk of request) {
    length += chunk.length
    if (length > 16 * 1024) throw requestError('Request body is too large.', 413)
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw requestError('Invalid JSON request body.')
  }
}

async function saveVideo(request, filename) {
  const contentLength = Number(request.headers['content-length'])
  if (Number.isFinite(contentLength) && contentLength > MAX_VIDEO_UPLOAD_BYTES) {
    request.resume()
    throw requestError(`Videos must be ${MAX_VIDEO_UPLOAD_LABEL} or smaller.`, 413)
  }

  const temporary = path.join(os.tmpdir(), `portfolio-video-${randomUUID()}.tmp`)
  let bytes = 0
  let tooLarge = false
  const limit = new Transform({
    transform(chunk, encoding, callback) {
      bytes += chunk.length
      if (tooLarge || bytes > MAX_VIDEO_UPLOAD_BYTES) {
        tooLarge = true
        callback()
      }
      else callback(null, chunk)
    }
  })

  try {
    await pipeline(request, limit, createWriteStream(temporary, { flags: 'wx' }))
    if (tooLarge) throw requestError(`Videos must be ${MAX_VIDEO_UPLOAD_LABEL} or smaller.`, 413)
    if (!bytes) throw requestError('The uploaded video is empty.')

    await mkdir(videoDirectory, { recursive: true })
    const { stem, extension } = parseFilename(filename)
    for (let suffix = 0; suffix < 1000; suffix++) {
      const actualName = `${stem}${suffix ? `-${suffix + 1}` : ''}${extension}`
      const destination = path.join(videoDirectory, actualName)
      try {
        await copyFile(temporary, destination, fsConstants.COPYFILE_EXCL)
        return { filename: actualName, destination, title: stem }
      } catch (error) {
        if (error.code !== 'EEXIST') throw error
      }
    }
    throw requestError('Could not create a unique filename for this upload.', 409)
  } finally {
    await rm(temporary, { force: true })
  }
}

function uploadedVideoApi() {
  return {
    name: 'uploaded-video-api',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const url = new URL(request.url || '/', 'http://vite.local')
        if (url.pathname !== '/__portfolio/uploads' && url.pathname !== '/__portfolio/uploads/rename') return next()

        const run = async () => {
          if (request.method === 'GET' && url.pathname === '/__portfolio/uploads') {
            return sendJson(response, 200, await readManifest())
          }

          if (request.method === 'POST' && url.pathname === '/__portfolio/uploads') {
            const { stem, extension } = parseFilename(url.searchParams.get('filename'))
            const ratio = url.searchParams.get('ratio')
            if (!['r9', 'r16', 'r4'].includes(ratio)) throw requestError('Invalid video dimensions.')
            const saved = await saveVideo(request, `${stem}${extension}`)
            const project = {
              id: randomUUID(),
              title: saved.title,
              category: 'Video Editing',
              ratio,
              src: `/videos/${encodeURIComponent(saved.filename)}`,
              filename: saved.filename,
              kind: 'video',
              uploaded: true,
              description: 'Uploaded video.'
            }
            try {
              await writeManifest([project, ...await readManifest()])
            } catch (error) {
              await rm(saved.destination, { force: true })
              throw error
            }
            return sendJson(response, 201, { project })
          }

          if (request.method === 'POST' && url.pathname === '/__portfolio/uploads/rename') {
            const body = await readJsonRequest(request)
            const uploads = await readManifest()
            const index = uploads.findIndex(project => project.id === body.id)
            if (index < 0) throw requestError('Uploaded project not found.', 404)

            const project = uploads[index]
            const { stem, extension } = parseFilename(project.filename)
            const next = renamedFilename(body.name, extension)
            const oldPath = path.join(videoDirectory, project.filename)
            const nextPath = path.join(videoDirectory, next.filename)

            if (next.filename !== project.filename) {
              try {
                await access(nextPath)
                throw requestError('A video with that filename already exists.', 409)
              } catch (error) {
                if (error.status) throw error
                if (error.code !== 'ENOENT') throw error
              }
              await rename(oldPath, nextPath)
            }

            const renamed = {
              ...project,
              title: next.stem,
              filename: next.filename,
              src: `/videos/${encodeURIComponent(next.filename)}`
            }
            uploads[index] = renamed
            try {
              await writeManifest(uploads)
            } catch (error) {
              if (next.filename !== project.filename) await rename(nextPath, oldPath)
              throw error
            }
            return sendJson(response, 200, { project: renamed })
          }

          response.setHeader('Allow', url.pathname.endsWith('/rename') ? 'POST' : 'GET, POST')
          return sendJson(response, 405, { error: 'Method not allowed.' })
        }

        run().catch(error => {
          if (!error.status) console.error('[uploaded-video-api]', error)
          if (!response.headersSent) sendJson(response, error.status || 500, { error: error.message || 'Video operation failed.' })
          else response.destroy(error)
        })
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), uploadedVideoApi()],
  server: { watch: { ignored: ['**/node_modules/**', '**/.git/**', '**/public/videos/**'] } }
})
