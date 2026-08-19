# Indian Street Food Order Desk

Mobile-friendly restaurant order-taking website for waiters.

## Files

- `index.html` - website page
- `Style.css` - mobile and desktop styling
- `Script.js` - menu search, order ticket, table selection, spice levels, and order history
- `Brand/` - Indian Street Food logo used in the header
- `MenuReferences/` - menu reference screenshots

## GitHub Upload

1. Go to GitHub and create a new repository.
2. Open the repository.
3. Choose **Add file** > **Upload files**.
4. Upload the contents of this folder, not the zip file itself.
5. Commit the files to the `main` branch.

## Vercel Deploy

1. Go to Vercel.
2. Choose **Add New** > **Project**.
3. Import the GitHub repository.
4. Use these settings:
   - Framework Preset: `Other`
   - Root Directory: `./`
   - Build Command: leave empty
   - Output Directory: leave empty or `.`
5. Click **Deploy**.

## Important

Order history is stored in each phone's browser storage. If all waiters need shared live order history across different phones, the app needs a backend/database.
