# Santhosh A — Portfolio V1 (React + TypeScript + Vite)

This ZIP contains the **full project** based on the original V1 AI Studio export, corrected for local use and GitHub → Vercel hosting. No Gemini API key or backend is needed.

## How to run on Windows

1. Extract this ZIP to a folder such as `C:\Users\admin\Desktop\portfolio-v1`.
2. Open the folder in VS Code, and in its PowerShell terminal run:

   ```powershell
   npm install
   npm run dev
   ```
3. Open the **Local** URL printed by Vite (the script requests port 3000; use whichever URL the terminal reports).
4. To verify the optimized production site, run:

   ```powershell
   npm run lint
   npm run build
   npm run preview
   ```

## Changes from the original AI Studio ZIP

- Fixed role title: **Python Full Stack Developer** (not cycling titles).
- All seven original hero Tech Stack badges are restored, in the original order: Python, Django, Django REST Framework, JavaScript, React JS, MySQL and Git. The badges no longer scroll or clip; they wrap as needed to remain fully visible. The full Skills section retains exactly 16 skills.
- Desktop hero grid gives extra space to the skill badges, and the circular photo is **280 × 280 px** on desktop.
- Original uploaded photograph is bundled at `public/assets/santhosh-profile.webp`. There is no Change Photo control or visitor-uploaded/localStorage photo.
- Both **Download Resume** buttons now open a résumé preview popup matching the requested layout. It displays the original PDF page, offers **Download .TXT**, and opens the **original PDF** for printing or saving via the browser viewer. No HTML résumé is generated; the original PDF stays unchanged.
- Direct Contact card has independent natural height, compact left-aligned social links, and Compose Email is beneath the helper text and left-aligned. The contact form opens the visitor's email application; it does not send email automatically.
- GitHub defaults to https://github.com/santhosh-1o, and FixNear repository to https://github.com/santhosh-1o/FixNear.
- Updated `esbuild` to `^0.28.2` to resolve Vite 8 dependency conflict. Removed AI Studio temporary logs, obsolete photo/HTML résumé tools and Bun lockfile.
- Existing V1 colors, light/dark theme, animated particle background, other sections and navigation are preserved.

## Publish on GitHub and Vercel

1. Verify `npm run build` locally.
2. Create an **empty public** GitHub repository `santhosh-1o/portfolio-v1`.
3. In the extracted project directory run:

   ```powershell
   git init
   git add .
   git commit -m "Initial commit: Portfolio V1"
   git branch -M main
   git remote add origin https://github.com/santhosh-1o/portfolio-v1.git
   git push -u origin main
   ```

4. In https://vercel.com/new, import the GitHub repository. Choose framework **Vite**, command `npm run build`, output directory **dist**. Deploy.
5. Check the public site on desktop and mobile, especially photo, Download Resume, contact links, project links and both themes.
6. After receiving the public URL, add a clickable **Portfolio** link to your résumé PDF, then replace `public/Santhosh_A_Resume.pdf` and push the change. The currently included PDF has **no portfolio URL yet**, because the site is not deployed.

## Important files

- `public/assets/santhosh-profile.webp`: your original photograph.
- `public/Santhosh_A_Resume.pdf`: original PDF sent by you (not regenerated).
- `src/data/portfolioData.ts`: personal details, skills, and project links.
- `src/components/HeroSection.tsx`: hero layout and 280px portrait.
- `src/components/HeroTechStack.tsx`: all seven original non-scrolling badges.
- `src/components/ContactSection.tsx`: two-card contact layout and mailto form.

**Notes:** no `.env` or API keys are required; never commit secrets. `npm run build` must complete before publication.
