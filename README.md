# OTC Digital Permit Book V2

A mobile-friendly Ohio Transit Company permit-book portal ready for GitHub and Vercel.

## Upload to GitHub from iPhone

1. Download and unzip `OTC_Digital_Permit_Book_V2.zip` in the Files app.
2. Open GitHub.com in Safari (the GitHub mobile app does not upload folders well).
3. Open `otci614/otc-digital-permit-book`.
4. Tap **Add file → Upload files**.
5. Upload the **contents** of the unzipped folder: `index.html`, `app.js`, `data.js`, `styles.css`, `vercel.json`, `README.md`, and the `assets` folder.
6. Commit the files to the `main` branch.
7. Vercel will deploy automatically if the repository is connected.

## Add real equipment and links

Edit `data.js` in GitHub. Add each truck/trailer under `window.OTC_UNITS`. Replace empty document URLs with Google Drive sharing links or public PDF links.

For Google Drive files, set sharing to **Anyone with the link can view**.

## Included document categories

Registration, Insurance, Annual Inspection, Cab Card / IRP, IFTA, Lease Agreement, KYU, NY HUT, Connecticut Permit, Other Permits, Samsara Driver App Manual, Driver Handbook, HOS Guide, ELD Guide, DOT Inspection Guide, Accident Procedures, DVIR Form, Maintenance Request, UCR, Oregon and New Mexico permits.
