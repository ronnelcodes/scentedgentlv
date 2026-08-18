# The Scented Gent LV Website

Static HTML/CSS/JavaScript website prepared for Netlify.

## Deploy
1. Upload this folder to a GitHub repository.
2. In Netlify, choose Add new site > Import an existing project.
3. Connect GitHub and select the repository.
4. Leave build command blank.
5. Publish directory: `.`
6. Deploy.

## Brand assets
Replace the placeholders in `/assets` and update the header markup when the final logo/headshot are ready.

## Forms
`contact.html` and `host.html` use Netlify Forms.

## Editing colors
All main colors are CSS variables at the top of `styles.css`.


## Brand assets updated
- Favicon/logo icon: `assets/favicon.png`
- Official palette: Onyx `#0D0D0D`, Royal Gold `#D4AF37`, Warm Bronze `#B8862B`, Cream `#F7F5F0`, Charcoal `#333333`.


## Host form email notifications
The Host page uses Netlify Forms and submits to the `host-interest` form. Submissions are stored in Netlify. To receive an email each time someone submits the form, open the deployed site in Netlify and add an email notification for the `host-interest` form using `Scentsy.Ronnel@icloud.com`. A direct email link is also included beneath the form as a fallback.
