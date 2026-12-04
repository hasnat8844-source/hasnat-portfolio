# Muhammad Hasnat — Portfolio

A responsive React and Vite portfolio with six routes, light and dark themes, editable project and skill content, and a contact form that clearly reports when it has not been connected to a service.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` for a production build and `npm run lint` for Oxlint.

## Personalize the portfolio

- Add your portrait and replace the profile placeholder in `src/components/ProfileVisual.jsx`.
- Add only verified project details, cover images, screenshots, demo videos, and real GitHub/demo URLs in `src/data/projects.js`. The gallery stays empty until you add projects.
- Set WhatsApp, GitHub, LinkedIn, Fiverr, and email values in `src/data/socialLinks.js`. Leave values empty until you have the real contact URL.
- Add your verified education, work history, achievements, and certifications to `src/data/experience.js`.
- Skill levels start unset. Choose them on the Skills page, or change the skill list in `src/data/skills.js`.
- Replace the experience and completed-project count placeholders on the About page with verified numbers.
- Add your own PDF as `public/resume.pdf`. The Home page checks that the file exists before showing the download link.
- Create a Formspree form, set `VITE_FORMSPREE_ENDPOINT` in `.env.local` to the endpoint issued by Formspree, then restart Vite. `.env.local` is ignored by git. No API/private key is needed in the browser.
- The contact form uses Formspree's JSON endpoint, browser required/email validation, and a honeypot field. It shows success only after Formspree returns a successful response.

The theme selection is saved in browser local storage.
