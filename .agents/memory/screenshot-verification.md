---
name: Screenshot verification quirks
description: Why full-page screenshots of public pages look blank and how to verify them
---
Full-page screenshots of the public marketing pages show empty sections: scroll-reveal content stays at opacity 0 and loading="lazy" images never load, because the capture doesn't scroll.
**Why:** the reveal hook only marks elements visible via IntersectionObserver.
**How to apply:** verify with a tall viewportSize (max 3000px) or temporarily bypass the reveal hook; never ship a bypass. Image URLs can be checked with curl.
