# NRBO Social Media App

NRBO is a single-page social media app built with Angular. Users can create an account, sign in, browse a feed, and interact with posts and other profiles.

## Features

- Register, sign in, and recover or change a password
- Browse the feed, community posts, your own posts, and saved posts
- Create posts; like, save, and share posts
- Read and add comments and replies
- View profiles, suggested users, and notifications
- Light and dark theme support

The app uses the Route Posts API at `https://route-posts.routemisr.com`. API configuration is in `src/environments/environment.ts`; the development environment currently uses the same API.

## Stack

- Angular 20, TypeScript, and RxJS
- Tailwind CSS 4 and PostCSS
- Font Awesome, Flowbite, ngx-spinner, ngx-toastr, and SweetAlert2
- Jasmine and Karma for unit tests

## Setup

Install a Node.js version supported by Angular 20 and npm, then run:

```sh
npm ci
npm start
```

Open `http://localhost:4200/`. The development server reloads when source files change.

## Build and tests

```sh
npm run build
npm test -- --watch=false
```

The production build is written to `dist/socialApp/browser`. The test command runs the complete Karma/Jasmine suite once and requires a locally available Chrome browser.

## Deploy

```sh
npm run deploy
```

This builds the app with the `/Social_Media-app/` base URL and publishes `dist/socialApp/browser` to GitHub Pages using `angular-cli-ghpages`. Run it from a checkout with permission to publish to the repository's Pages branch.
