# Implementation Plan: Developer Guide Block Comments

This plan outlines adding highly visible, standardized block comments to your core React components in the `d:\portfolio\2-Futuristic Portfolio Website` workspace. These comments will serve as a permanent "map" so you can easily locate and modify your name, titles, projects, and other content in the future.

## User Review Required
Please review the list of files to be documented below. Let me know if you approve this approach so I can start adding the comments!

## Proposed Changes

I will add a `/* TO EDIT: ... */` block at the top of each file, and specific internal inline comments right next to the code that needs to be changed.

### Navigation (`Navbar.tsx`)
- Add comments pointing exactly where to change the **Logo Text** (e.g., `AL </DEV>`) and the Navigation Links.

### Hero Section (`Hero.tsx`)
- Add block comments highlighting where to edit:
  - Your **Main Name/Title** (e.g., ALEXANDER).
  - Your **Subtitle** (e.g., AI/ML Engineer | Builder).
  - Your **Bio/Introduction** paragraph.
  - The Call-to-Action button links and text.

### About Section (`About.tsx`)
- Add comments detailing where to edit:
  - The **Biography text** paragraphs.
  - The **Tech Stack** array (React, Python, etc.) to easily add or remove skills.
  - The **Profile Image** source link.

### Projects Section (`Projects.tsx`)
- Add a highly visible block comment right above the `projects` data array. It will explain the exact fields (`title`, `desc`, `tags`, `link`, `github`) so you can copy-paste to add new projects in the future.

### Contact Section (`Contact.tsx`)
- Add comments locating where to change:
  - The **Contact Email** address.
  - The **Social Links** (LinkedIn, GitHub, Twitter, Discord, VSCO, Spotify).
  - The usernames/handles displayed on the cards.

### Footer (`Footer.tsx`)
- Add comments indicating where to change the Copyright name and year.

## Verification Plan
After applying the comments, I will run the development server to ensure no syntax errors were introduced by the comments and that the application renders perfectly.
