# Luka Tizić - Portfolio (semperor)

This is my personal portfolio built with **Next.js**, showcasing my work, projects, and experience as a Front-End Developer.  
It highlights my focus on creating responsive, user-friendly, and visually appealing web experiences.

# 🚀 Built With
- Next.js  

# 🌐 Live Demo
[Visit Portfolio](https://semperlabs.vercel.app/)

# 👤 About Me
I’m Luka Tizić, a Front-End Developer passionate about building modern, thoughtful web experiences and continuously improving my skills.  

# 📫 Contact
- [LinkedIn](https://www.linkedin.com/in/luka-tizi%C4%87-529a1b240/)
- Email: `lukatizic7@gmail.com`

# 🧩 Pages
- `/` particle wordmark (semperor, glitching into semp404), projects and contact. The site-wide "hack" plays once per visit.
- `/contact` contact form, sent through [Resend](https://resend.com) by `app/api/contact`.
- `/imagine` drone photography with a full-screen viewer.
- `/lab/black-hole` and `/lab/watch` standalone WebGL / Three.js pieces (plain HTML in `public/lab`).

# ⚙️ Running it
```bash
pnpm install
cp .env.example .env.local   # add RESEND_API_KEY so the contact form can send
pnpm dev
```
On Vercel, add `RESEND_API_KEY` under Project Settings > Environment Variables.

