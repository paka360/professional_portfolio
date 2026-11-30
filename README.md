# Pakalnah Sackey portfolio

Built with React, TypeScript, Tailwind CSS and Motion. Vite runs and builds it.

This download is source code. **Double-clicking `index.html` will show a blank page.** Follow the steps below.

## 1. Install the tools (once)

1. Install the current LTS version of Node.js from https://nodejs.org (22.12 or newer).
2. Install VS Code from https://code.visualstudio.com. It underlines mistakes as you type.

## 2. Run it on your computer

1. Unzip the download and open the `portfolio-motion` folder in VS Code.
2. Open **Terminal > New Terminal**.
3. Run `npm install`. This downloads Motion and the other packages, so you need internet.
4. Run `npm run dev`.
5. Open the address shown, usually http://localhost:5173. The page updates when you save.

## 3. Check the build

1. Run `npm run typecheck`.
2. Run `npm run build`.

This code has not yet been run with the real Motion and Vite packages, or type checked. If either command shows an error, copy the whole message into the chat so it can be fixed.

## 4. Check the animations

Check each of these in the browser:

- [ ] The intro plays on the first visit and **Skip intro** works. To see it again, close the tab and open a new one.
- [ ] The headline decrypts and the text below it rises into place.
- [ ] Sections appear as you scroll, and no section stays blank.
- [ ] The code blocks between sections settle as you scroll, including above the footer.
- [ ] Pages fade between each other and each new page starts at the top.
- [ ] The line under the navigation and the highlight on the skill tabs slide.
- [ ] The phone menu opens and closes smoothly (narrow the window to check).
- [ ] Project filters rearrange the list, and diagram lines move when you point at a project.
- [ ] The dark "redacted" bars slide open.
- [ ] With **reduce motion** turned on in your device settings, movement is reduced.

## 5. Edit your content

Edit `src/content/portfolio.ts`.

**Check the wording.** The headline, introductions, project summaries and categories, and "Developer" role on three projects were written from your CV. Change anything that isn't accurate.

**Add when ready** (empty items are hidden): project years, outcomes, lessons, screenshots and links; certificate dates and verification links; Robotics Club dates; your photo and résumé; an ethics statement, write-ups and FAQ.

| File | Put it in | Setting |
|---|---|---|
| Photo (800 x 1000) | `public/images` | `photo: "/images/me.jpg"` |
| Project screenshot (1200 x 840) | `public/images` | `image: "/images/lab.jpg"` and describe it in `imageAlt` |
| Résumé (PDF) | `public/images` | `resumeFile: "/images/resume.pdf"` |

Your phone number is not on the site. Remove it from your résumé unless you want it public.

**Diagrams** were drawn from the short descriptions in your CV. Check that each matches how the project works, including the "RFID reader" label. Use `visual: ""` to remove one. Their labels are in `src/components/Diagram.tsx`.

The "Personal portfolio website" project describes the earlier site in your CV. Add its link, or remove it if this site replaces it.

If you change your name or role, also update the title and description lines in `index.html`.

## Contact form

With `formEndpoint` empty, the form opens the visitor's email app with a draft. To send from the page, create a form with a service such as Formspree and paste its `https://` address into `formEndpoint`. Check its limits and privacy terms.

## 6. Publish with Vercel

1. Create a GitHub repository and upload this project. Leave out `node_modules` and `dist`.
2. At https://vercel.com, choose to add a new project and import the repository.
3. Choose the **Vite** preset if it isn't selected. The build command is `npm run build` and the output folder is `dist`.
4. Deploy, then test the site and contact form on your phone.

After `npm install`, also upload the `package-lock.json` file it creates. It keeps package versions the same between builds.

`vercel.json` adds security headers. After publishing, check that the site loads without errors in the browser console.

## Before publishing

Everything on the site is public, **including text behind the redacted bars**. Do not include passwords, keys, private client details, internal addresses, or anything you don't have permission to share.

## Where things are

| Folder or file | Contents |
|---|---|
| `src/content` | Your information |
| `src/pages` | One file for each page |
| `src/components` | Reusable parts, including the code rain, transitions and diagrams |
| `src/lib/motion.ts` | Shared animation timing |
| `src/lib/ui.ts` | Shared Tailwind classes |
| `src/index.css` | Tailwind setup, colours and fonts |
| `public` | Fonts and images |

Fonts are included under the SIL Open Font License (see `public/fonts`).
