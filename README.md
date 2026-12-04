# Muhammad Hasnat Abbasi — Portfolio

A responsive React and Vite portfolio for AI/ML engineering, applied machine learning, and computer-vision work. Its paper-led editorial design uses an asymmetric home page, varied project layouts, a responsive React Router navigation, a persistent light/dark theme, and a Formspree contact form that reports clearly when the service is not configured.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to validate the app and create a production build.

## Project content

The project gallery is maintained in `src/data/projects.js`. It currently links to public repositories verified from their repository metadata and READMEs:

- [College Admission Prediction](https://github.com/hasnat8844-source/Genz-College-Admission-prediction)
- [SMS Spam Detection](https://github.com/hasnat8844-source/Spam-detcetion-)
- [Heart Disease Prediction](https://github.com/hasnat8844-source/heart-disease-prediction)
- [X-Ray Pneumonia Detection](https://github.com/hasnat8844-source/X-Ray-Pneumonia-detection-Using-CNN)
- [OpenCV Image Processing Projects](https://github.com/hasnat8844-source/OpenCV-Basic-Image-Processing-Projects)

No live-demo links are listed because no working demos were verified. Add a `demoUrl` only after a real demo is available. The skills page intentionally leaves unverified categories and proficiency levels unclaimed.

## Experience and courses

The Experience page lists the AI and Android internship at Solfreaks (Private) Limited and details transcribed from the supplied certificate. The Courses page lists the Artificial Intelligence course completed at TechBloom IT Training and Education Centre from September to November 2025. These records are maintained in `src/data/experience.js`.

The public certificate images are in `public/certificates/`. The internship image is a derived copy with the government ID number redacted; the supplied original is not included.

## Personal details and integrations

- GitHub is configured in `src/data/socialLinks.js`. Add LinkedIn or email only when the correct public URL or address is available.
- A resume PDF was not present when this portfolio was updated. Add a verified file as `public/resume.pdf`; the home page checks that it exists before showing a download link.
- To connect the contact form, set `VITE_FORMSPREE_ENDPOINT` in `.env.local` to the Formspree endpoint issued for your form, then restart Vite. `.env.local` is ignored by git. The form uses browser validation, a honeypot, and success/error states.
- The BSCS entry is only referenced in a public project README; institution, dates, and completion status are not provided. Keep future profile details accurate and evidence-based.

## Deployment

The Vite base path and React Router basename are configured for GitHub Pages at `/hasnat-portfolio/`. Keep these aligned with the repository's deployment setup.
