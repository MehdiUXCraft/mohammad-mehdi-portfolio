# Portfolio
## Publish
1. Create a GitHub repository and upload everything inside this folder.
2. In Vercel: Add New > Project, pick the repository, Framework "Other", Deploy.
## Add a project
1. Put the image in assets/projects/uiux (or graphic).
2. Open data/uiuxProjects.js (or graphicProjects.js), copy one block, change title, category, description, cover and links (UI/UX: prototypeUrl and caseStudyUrl; graphic: url). Keep the commas between blocks.
3. Commit. Vercel redeploys by itself.
## Edit text
Stats, experience, education, skills and links are in data/profile.js.
## Real form submissions
Paste your Formspree URL into formEndpoint in data/profile.js. Without it, the form opens an email app.

## Keep your current site safe
Use a NEW repository and a NEW Vercel project. Do not upload over the old repository: its old files would mix with these.

## Homepage and extra images
Set "featured": true to show a project on the homepage. Add "images": ["path", ...] for extra preview pictures.
About text is in about.html; tool icons are in data/icons.js.
