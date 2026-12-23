KEYBLOCKS WEBSITE - UPDATE (changed files only)
Copy every file into your React project at the same path, replacing the old one.

NEW files:     api/form.js, vercel.json, src/pages/ComingSoon.jsx
CHANGED files: package.json, package-lock.json, public/.htaccess, src/App.jsx,
               src/data/seo.js, src/components/Footer.jsx, src/pages/About.jsx,
               src/effects/main.js, src/styles/style.css, src/styles/home-ai.css

1) Run once:  npm install      (adds nodemailer + busboy for the form email)

2) Vercel -> Project -> Settings -> Environment Variables, add:
     SMTP_USER = madhu.developeronline@gmail.com
     SMTP_PASS = <your 16-character Gmail App Password>
     MAIL_TO   = info@keyblocksstrategy.com      (optional; this is the default)
     MAIL_CC   = madhu.keyblocks@gmail.com       (optional; extra copy)
   Then Redeploy (Deployments -> ... -> Redeploy) so the variables take effect.

3) git add . && git commit -m "Forms via Gmail SMTP, legal pages, footer, team bios" && git push

All forms (Book Appointment, Contact, Careers with CV, Newsletter) now post to /api/form.
On Hostinger the same URL is routed to form-handler.php by public/.htaccess.
