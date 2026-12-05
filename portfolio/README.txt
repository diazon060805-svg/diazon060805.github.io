PORTFOLIO WEBSITE: HOW TO USE
=============================
1. RUN IT
   Open index.html in any browser (double-click). No install needed. For live editing, use VS Code with the "Live Server" extension.

2. FOLDER MAP
   index.html, skills.html, about.html, projects.html, contact.html
   css/style.css   all styling
   js/script.js    all behavior
   images/         all pictures

3. REPLACE THE PROFILE PICTURE
   Save your photo as images/profile.jpg (portrait, about 800x1000 px, under 300 KB). Same filename = it appears on Home and About. Different filename: edit the <img src> under the "PROFILE PHOTO" comment in index.html and about.html.

4. PROJECT IMAGES
   Thumbnails: images/project-1.jpg ... project-4.jpg (16:10, about 1200x750 px, under 300 KB).
   Modal gallery: images/project-1-1.jpg, project-1-2.jpg, then project-2-1.jpg, and so on.
   Until you add them, a colored placeholder shows. Use .jpg, or change the extension in the HTML/JS.

5. ADD A NEW PROJECT
   a) projects.html: copy a whole <article class="card project"> block. Change data-category (must match a filter button exactly), the image names, title, text and data-project="mykey" data-img="5".
   b) js/script.js: add "mykey: [title, overview, objectives, role, tools, challenges, output]" inside the P object.
   c) Remove the word "example" from the labels once the project is real.

6. EDIT PERSONAL INFO, COLORS, FONTS
   Search every file for "EDIT" comments. Your name appears in the logo and footer of each page.
   Colors and fonts: top of css/style.css (:root). Change --accent, --navy, --font-head, --font-body. Skill bars: change data-level (0-100) in skills.html, or delete the bar.
   Skills, services and project text are placeholders. Keep only what is true for you.

7. CONNECT THE CONTACT FORM
   The form validates input but does NOT send email yet. Easiest option: Formspree (formspree.io) or Web3Forms.
   - Create a form there and copy its endpoint URL.
   - In js/script.js, in the submit handler, after validation passes, add:
       fetch('YOUR_ENDPOINT_URL', {method:'POST', body:new FormData(form), headers:{Accept:'application/json'}})
         .then(r => { s.textContent = r.ok ? 'Message sent. Thank you!' : 'Could not send. Please email me directly.'; if (r.ok) form.reset(); });
   - Remove the "not connected yet" message line.

8. PUBLISH
   Upload the whole portfolio folder to GitHub Pages, Netlify or Cloudflare Pages (all free).
