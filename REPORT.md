---
title: "Week 5: Single Page Application Simulation"
author: "Aadarsh Rajesh Jha"
---

# Project plan
A trekking site with Home, Trips, About and Contact views inside one HTML page.

# Architecture

| File | Role |
|---|---|
| index.html | Header, navigation and content container |
| css/style.css | Layout and transitions |
| js/app.js | Data, state, views and routing |
| assets/hills.svg | Image |

# Dynamic content and navigation
Each route is a function that returns HTML. Changing the URL hash adds a browser history entry and fires `hashchange`, which renders the matching view without reloading. Back and Forward therefore work.

Hash routing was chosen because it works on GitHub Pages and from a local file without server settings.

# State management
Saved trips are held in an array and stored in localStorage when available.

# Error handling
Unknown addresses show a "Page not found" view. Storage errors are caught, and the contact form checks for an empty name.

# Challenges and approaches
- **Events on new content:** listeners are on the container, not on each button.
- **Replaying the animation:** the class is removed, layout is read, and the class is added again.
- **Focus after rendering:** focus moves to the content or the clicked button.

# Testing checklist
Open each menu item, use Back and Forward, reload on Trips, and visit `#/xyz`.
