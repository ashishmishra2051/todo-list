# Shopping list

A simple shopping list by category, with quantities, notes, planned dates and a history of what was bought.

It is a plain web page served by GitHub Pages. There is no sign-in and nothing to build. The list is saved only in the browser on the device where it is used, never in this repository.

- `index.html`: the whole app
- `sw.js`: lets it open without internet
- `manifest.webmanifest`, `icon-*.png`: name and icon on the home screen
- `fonts/`: Figtree and Gabarito, with their licences

Keep the web address the same. The saved list belongs to that address, so a new address starts empty.

With every change, raise `VERSION` in `index.html` by one. The app shows it at the bottom and offers a refresh when a newer one is published.
