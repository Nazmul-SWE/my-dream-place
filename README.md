# my Dream Place
 
A travel and hotel booking website built from a Figma design with HTML, CSS and JavaScript.
 
**Live demo:** https://my-dream-place-gold.vercel.app
 
## Features
 
- Responsive layout for desktop, tablet and mobile
- Sign in, register and password reset screens with form validation
- Show or hide password, and "Keep me signed in"
- Booking bar with check-in and check-out dates and a guest counter
- Search results filtered by property name, budget, rating, property type and features
- Sort by price or name, and load more results
 
## Pages
 
| Page | File |
| --- | --- |
| Home | `index.html` |
| Search results | `search.html` |
| Sign in | `sign-in.html` |
| Register | `register.html` |
| Create password | `create-password.html` |
| Forgot password | `forgot-password.html` |
| Check inbox | `check-inbox.html` |
 
## Folder structure
 
```
.
├── assets/          images, icons and fonts
├── css/
│   ├── style.css        main styles
│   └── responsive.css   media queries
├── js/
│   ├── session.js   checks whether the user is signed in
│   ├── main.js      menu, user dropdown, sign out, welcome popup
│   ├── booking.js   dates and guest counter
│   ├── search.js    filters, sorting and load more
│   └── auth.js      sign in, register and password validation
└── *.html           pages
```
 
## How to run
 
Open the [live demo](https://my-dream-place-gold.vercel.app), or download the project and open `index.html` in a browser. No installation is needed.
 
## Note
 
This is a front-end demo with no backend:
 
- Any validly formatted email and any password will sign you in.
- No reset email is actually sent.
- The hotel data is written in the HTML, and "Load more" repeats the same hotels.
- The destination, dates and guest count do not filter the results.