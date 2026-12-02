# Muhammadjon — 3D Portfolio
## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build && npm run preview
## Replace
- Theme: toggle in navbar (saved in localStorage); colors are CSS variables in src/index.css
- Profile photo: public/images/profile.svg (or replace with your own profile.png and update the path)
- Project images: public/images/projects/{aura,kinetic,portfolio}.png
- CV: public/Muhammadjon-CV.pdf
- Project/GitHub URLs: src/data.js (live / repo; null keeps buttons disabled)
- Contact form opens the visitor's email app (mailto). Connect Formspree/EmailJS for real sending.
