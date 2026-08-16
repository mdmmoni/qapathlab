# QAPathLab

A beginner-friendly QA learning website built with HTML, CSS, and JavaScript.

## Open in Visual Studio Code

1. Extract `qapathlab-project.zip`.
2. Open Visual Studio Code.
3. Select **File → Open Folder** and choose the `qapathlab` folder.
4. Install the **Live Server** extension by Ritwick Dey.
5. Right-click `index.html` and select **Open with Live Server**.

Your local address will usually be `http://127.0.0.1:5500/`.

## Project structure

- `index.html` — homepage
- `styles.css` — shared homepage and lesson styling
- `script.js` — navigation and MailerLite waitlist behavior
- `qa-fundamentals/index.html` — first course lesson

## Recommended publishing workflow

1. Create a GitHub repository named `qapathlab`.
2. Push this folder to GitHub from Visual Studio Code.
3. In Cloudflare, open **Workers & Pages** and create a **Pages** project.
4. Connect the GitHub repository.
5. Use `/` as the build output directory and leave the build command empty.
6. After deployment, add the custom domains `qapathlab.com` and `www.qapathlab.com`.

## Important

The MailerLite form currently uses the existing form ID. Update the MailerLite account name, sender information, form title, and confirmation email branding from AppsTestLab to QAPathLab.
