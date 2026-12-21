# Affiliate Marketing Starter Guide

A free, mobile-first learning page that teaches the basics of affiliate marketing from scratch, laying a base foundation to help beginners understand affiliate marketing before getting started, it explains through short voice lessons. Built for beginners and for affiliates who have started but aren't making sales yet.

**Live site:** https://josh3095.github.io/Affiliate-marketing-starter-guide/

![Screenshot of the Affiliate Marketing Starter Guide](site-preview.jpg)

## Why I built it

Most beginners get confused about what affiliate marketing really is, and many new affiliates don't know how to structure their work or make sales. I wanted a simple way to explain it in plain language that people can listen to on their phone, on mobile data, at their own pace.

I built the page for my own audience. It's shared with my affiliate masterclass group, and it also lets me see which lessons people actually listen to and what they think of them.

## Who it's for

- Complete beginners
- Affiliates who aren't making sales yet
- Students
- Stay-at-home mums
- Anyone who wants to start earning online

## Features

- **10 voice lessons** in simple language, from the introduction to building a structure for your affiliate work
- **Mobile-first design** that works well on small screens and slow connections
- **Audio loads only when played**, so visitors don't spend data on lessons they never open
- **Feedback section** with Helpful / Not helpful buttons and an optional comment, sent without reloading the page
- **Analytics** with Google Analytics 4 to track visits, lesson plays and button clicks
- **Clear calls to action**: a link to the full course and a button to join the WhatsApp masterclass group
- **Dark theme with gold accents**

## Built with

- HTML5
- CSS3 (custom styling, responsive layout)
- JavaScript (vanilla): custom audio handling, feedback form, analytics events
- Formspree for receiving feedback
- Google Analytics 4
- GitHub Pages for hosting

## How it works

- Each voice lesson has a label, so Google Analytics can show exactly which lessons get played.
- Audio files use `preload="none"`, which means the browser downloads a lesson only when someone presses play.
- The feedback form is sent in the background with `fetch`, so the visitor stays on the page and sees a thank-you message. The responses land in my email through Formspree.

## Project structure

```
index.html
style.css
script.js
hero-img.jpg
profile.jpg
course.jpg
audio/
  note1.mp3
  note2.mp3
  ...
```

## Run it locally

1. Download or clone this repo.
2. Open `index.html` in your browser.

The feedback form and analytics need an internet connection to work.

## Deployment

The site is hosted on GitHub Pages and deploys straight from the `main` branch. Any change I push goes live in a minute or two.

## What I learned

- Building and styling a full landing page from scratch
- Handling audio with JavaScript, including loading only on play
- Sending a form with `fetch`, and moving from one form service to another when hosting changed
- Tracking real user behaviour with Google Analytics events
  

## Author

**Ejogo Joshua (Dev Josh)**, frontend developer from Nigeria

GitHub: [@Josh3095](https://github.com/Josh3095)
