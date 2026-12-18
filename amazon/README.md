# Amazon India UI Clone

A frontend practice project that recreates selected parts of the Amazon.in shopping experience. It is part of the team's shared Git collaboration repository.

## Project status

**In progress.** The current implementation includes the primary header/navigation layout and an initial hero area. The offers, deals, recommendations, and footer sections are still placeholders for future development.

## Tech stack

- HTML5 for page structure
- CSS3 for layout and styling
- Vanilla JavaScript for small interface interactions

No frontend framework or build tool is currently configured.

## Current features

- Amazon-inspired logo and delivery-location area
- Primary navigation with category selection
- Search input and submit interaction
- Language, account, orders, and cart areas
- Secondary navigation links
- Initial main-content hero section

The search interaction currently prevents an empty submission and updates the category label. It does not perform a real product search.

## Folder structure

```text
amazon/
├── README.md
├── assets/
│   └── images/
├── css/
│   ├── body.css
│   ├── footer.css
│   ├── header.css
│   └── style.css
├── js/
│   └── main.js
├── index.html
└── workflow.txt
```

## Run locally

1. Clone the parent repository.
2. Open the `amazon/` folder in VS Code.
3. Open `index.html` with VS Code Live Server, or open the file directly in a browser.

All asset and stylesheet paths are relative to this project folder. Keep new Amazon-specific files inside `amazon/`.

## Suggested next steps

- Build the hero/banner content.
- Add offers, deals, and product recommendation sections.
- Implement the footer.
- Improve responsive behavior for tablet and mobile screens.
- Add and test meaningful interactions where needed.

## Collaboration

- Create a feature branch for each task.
- Keep changes limited to the `amazon/` folder unless a shared repository file needs updating.
- Use clear commit messages and open a pull request targeting `main`.
- Test the page before requesting review.

See the [parent repository README](../README.md) for team-wide collaboration rules and repository structure.
