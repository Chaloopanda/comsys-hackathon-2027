# Deployment & Configuration Guide — COMSYS Hackathon 2027

This site is architected as a **zero-backend, static-friendly Next.js (App Router)** application designed to run **100% free on Vercel's Hobby plan**.

---

## 1. Updating TBA Details (`src/config/hackathon.ts`)

Every dynamic or TBA field lives in a single strongly typed file: [`src/config/hackathon.ts`](src/config/hackathon.ts). Editing values there automatically updates every section across the site.

### A. Dates & Live Countdown
1. Set `eventMeta.targetDateISO` to a valid ISO 8601 timestamp, e.g.:
   ```ts
   targetDateISO: "2027-03-20T09:00:00+05:30",
   ```
2. Update `eventMeta.dateDisplay`, `venue`, `venueShort`, `mode`, and `modeShort`.
3. Flip `featureFlags.showLiveCountdown` to `true`.
   - The Hero status terminal automatically switches into a live countdown timer.

### B. Registration Link (Unstop / Devfolio / Google Forms)
- Paste your live registration URL into `eventMeta.registrationUrl` (or `unstopOrDevfolioUrl`).
- Every **"Get Notified"** / **"Pre-Register"** CTA in the Navbar and Hero automatically turns into **"Register Now"** opening your link in a new tab.

### C. "Notify Me" Form Endpoint (Optional Free Backend)
- Leave `eventMeta.notifyEndpoint: null` for zero-backend preview mode (saves confirmation client-side without errors).
- To receive real emails for free, create a form at **Formspree** or **Web3Forms** and paste the POST endpoint URL into `eventMeta.notifyEndpoint`.

### D. Unlocking Tracks, Prizes, Sponsors & Team
Flip the booleans in `featureFlags`:
- `tracksRevealed: true` — Removes the preview banner and unlocks track cards.
- `prizesRevealed: true` — Removes the mystery blur and displays the values from `prizes[].amount`.
- `sponsorsRevealed: true` — Renders confirmed entries from `sponsors[]` instead of the open tier grid.
- `teamRevealed: true` — Renders confirmed entries from `teamMembers[]` instead of the "Announcing Soon" cards.

### E. Sponsor Prospectus
- Upload your sponsorship PDF to Google Drive or place it in `public/prospectus.pdf`.
- Set `eventMeta.sponsorProspectusUrl` to the URL (or `"/prospectus.pdf"`).

---

## 2. Local Development & Verification

```bash
npm install
npm run lint
npm run build
npm run dev
```

Open `http://localhost:3000` to preview locally.

---

## 3. Free Deployment on Vercel (Hobby Plan)

1. Push the `comsys-hackathon-2027` directory to a GitHub repository:
   ```bash
   git add .
   git commit -m "Launch COMSYS Hackathon 2027 site"
   git branch -M main
   git remote add origin https://github.com/<your-org>/comsys-hackathon-2027.git
   git push -u origin main
   ```
2. Sign in to [vercel.com](https://vercel.com) with GitHub (Hobby plan is free).
3. Click **Add New → Project** and import your repository.
4. Confirm defaults:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next` (auto-detected)
   - Environment Variables: **None required**
5. Click **Deploy**. Your site will be live on a `*.vercel.app` URL with automatic HTTPS and CI deploys on every push to `main`.

### Connecting a Custom Domain (Optional)
1. In your Vercel project dashboard, go to **Settings → Domains**.
2. Add your domain (e.g., `hackathon.comsysedu.org`).
3. Update the DNS `CNAME` or `A` record at your domain registrar as instructed by Vercel.
4. SSL is provisioned automatically at no extra cost.
