# Implementation Guide

## Suggested directory reference
Copy the `icons/`, `illustrations/`, `tokens/`, `fonts/` and `images/` directories into the prototype's shared public asset directory without renaming the source files.

## SVG icons
Use the file as an image for decorative icons. For recoloring through CSS, prefer inline SVG or a mask approach; an external SVG loaded through `<img>` does not inherit the host element's `currentColor`. Always give icon-only buttons an accessible name.

## Colors
Import `tokens/colors.css` globally. Prefer semantic CSS aliases in application code instead of scattering raw hex values. Color values in this export are sourced from the Approved color system.

## Typography
The CSS family declarations do not bundle fonts. Until approved font files are added, browser fallbacks will render. Avoid claiming pixel-perfect typography until the WOFF2 files are present.

## Photography and ethical usage
Only use photos after license, creator and publication authorization are recorded. Label stock imagery as illustrative in design notes and never imply the depicted people are real JoyFund beneficiaries, patients, donors, campaign participants or staff. Campaign-specific pages should use approved campaign-specific imagery rather than unrelated stock photos.

## Illustrations
The included SVGs are neutral generic placeholders for empty, success, error, pending, community and healthcare contexts. They are not official brand assets and should be replaced or formally approved before production.
