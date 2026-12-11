# Prasana S Portfolio (React + Vite + GSAP)
npm install
npm run dev      # open the link it prints
npm run build    # production files in dist/

Change your photo: replace public/images/profile.jpg (keep the name, or edit `photo` in src/data/profile.js).
Add videos: copy MP4s into public/videos, then add entries in src/data/projects.js.
Quick preview: while `npm run dev` runs, use "+ Upload video or image" in Works. Uploaded videos up to 100 MiB are saved in public/videos and their project entries persist in public/videos/uploads.json; image previews remain session-only. Production uploads require a configured API and persistent storage provider.
Edit text, skills, timeline, social links: src/data/profile.js
