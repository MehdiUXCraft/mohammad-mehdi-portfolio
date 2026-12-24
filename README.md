# Portfolio
## Publish
1. Create a GitHub repository and upload everything inside this folder.
2. In Vercel: Add New > Project, pick the repository, Framework "Other", Deploy.
## Add a project
1. Put the image in assets/projects/uiux (or graphic).
2. Open data/uiuxProjects.js (or graphicProjects.js), copy one block, change title, category, description, cover and url. Keep the commas between blocks.
3. Commit. Vercel redeploys by itself.
## Edit text
Stats, experience, education, skills and links are in data/profile.js.
## Real form submissions
The form opens the visitor's email app. To receive messages directly, create a form at formspree.io, set <form action="YOUR_URL" method="post"> in contact.html and delete the form.onsubmit line in app.js.

## Keep your current site safe
Use a NEW repository and a NEW Vercel project. Do not upload over the old repository: its old files would mix with these.
