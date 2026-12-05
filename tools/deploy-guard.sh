#!/bin/sh
# Tests that must pass before Vercel deploys (vercel.json buildCommand).
set -e
node --test \
  tests/hub-programme-links.test.mjs \
  tests/programme-pages.test.mjs \
  tests/seo-sitemap-integrity.test.mjs \
  tests/adsense-public-quality.test.mjs \
  tests/site-chrome.test.mjs \
  tests/nationality-pages.test.mjs \
  tests/list-pages.test.mjs \
  tests/ad-policy.test.mjs
