# Git Collaboration Projects

A shared workspace for learning web development, practising Git/GitHub collaboration, and building multiple frontend projects as a team.

Instead of keeping every project in a separate repository, each project lives in its own top-level folder. This keeps the codebases organised while allowing the team to collaborate in one place.

## Repository Goals

- Build practical web development projects together.
- Practise Git and GitHub workflows, including branches and pull requests.
- Write clean, readable, and maintainable code.
- Improve communication, teamwork, and problem-solving through reviews and feedback.

## Projects

| Project | Folder | Description | Entry point |
| --- | --- | --- | --- |
| Amazon India UI Clone | [`amazon/`](./amazon/) | Frontend recreation inspired by Amazon.in. | [Project docs](./amazon/README.md) · [`index.html`](./amazon/index.html) |
| Meesho UI Clone | [`meshoo/`](./meshoo/) | Frontend shopping-site UI inspired by Meesho. | [Project docs](./meshoo/README.md) · [`index.html`](./meshoo/index.html) |

> Folder name note: the Meesho project is currently stored in the repository as `meshoo/`. Keep using that exact path unless the folder is intentionally renamed.

## Repository Structure

```text
Git_Collab_Project_1/
├── README.md
├── amazon/
│   ├── assets/
│   │   └── images/
│   ├── css/
│   │   ├── body.css
│   │   ├── footer.css
│   │   ├── header.css
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── index.html
│   └── workflow.txt
└── meshoo/
    ├── assets/
    │   ├── icons/
    │   └── images/
    ├── css/
    │   └── nav.css
    └── index.html
```

### Project folder conventions

- Keep each new project inside its own top-level folder.
- Keep project-specific HTML, CSS, JavaScript, images, icons, and other assets inside that project's folder.
- Use clear subfolder names such as `css/`, `js/`, and `assets/`.
- Keep each project's dependencies and instructions separate when they differ.
- Do not place one project's files inside another project's folder.

## Team Members

Roles shown below reflect the current README assignments. Other responsibilities can be agreed on as projects progress.

| No. | Name | Current role |
| --- | --- | --- |
| 1 | Soumya Ranjan | Frontend |
| 2 | Abinash | Frontend |
| 3 | Ishan | To be assigned |
| 4 | Subham | To be assigned |
| 5 | Anand | To be assigned |
| 6 | Simran | To be assigned |

## Git Branches

The following branches were present when this README was last reviewed:

- `main` - shared integration branch.
- `frontend` - frontend work.
- `feature/header-navbar` - header and navigation feature work.

Branch names can change as the team creates and completes tasks. Check the repository's **Branches** page for the latest list.

## How We Collaborate

1. Choose a project folder and agree on a small task.
2. Create an issue or communicate the task to the team.
3. Create a feature branch from the latest `main`.
4. Make changes only in the relevant project folder.
5. Commit focused changes with clear messages.
6. Push your branch and open a pull request targeting `main`.
7. Review the changes, address feedback, and merge when approved.

**Important:** Do not push project changes directly to `main`. Use pull requests so the team can review changes before integration.

## Getting Started

1. Install Git and create a GitHub account.
2. Clone the repository:

   ```bash
   git clone https://github.com/soumyaranjanmohanta123-wq/Git_Collab_Project_1.git
   ```

3. Open the repository folder in your code editor.
4. Navigate to the project you want to work on.
5. Open that project's `index.html` in a browser, or use a local development server such as VS Code Live Server.
6. Create a feature branch before making changes.

## Team Guidelines

- Be respectful and supportive. Everyone is here to learn.
- Keep tasks small and communicate progress.
- Work within the correct project folder.
- Explain changes clearly in commit messages and pull requests.
- Review code to help each other improve.
- Test your changes before requesting a review.
- Never commit passwords, API keys, tokens, or other secrets.
- Avoid editing another member's work without communicating first.

## Ideas for the Next Contributions

These are small, practical tasks that contributors can pick up while improving the existing projects:

- **Amazon clone:** build the hero banner, add deal/product cards, and make the search interaction show a useful demo message.
- **Amazon clone:** improve the secondary navigation on smaller screens and complete the footer links.
- **Meesho clone:** polish the search bar, replace the demo action buttons with clear account/cart actions, and add a responsive navbar.
- **Both projects:** check spacing, image sizes, hover states, and mobile layout before opening a pull request.

## Adding a New Project

1. Create a new folder at the repository root, for example `project-name/`.
2. Add that project's own source files and assets inside it.
3. Keep its folder structure consistent and easy to understand.
4. Add the project name, short description, and entry-point link to the **Projects** table above.
5. Update the **Repository Structure** section so it reflects the actual files and folders.

## Learning Together

This repository is a shared learning space. Questions, mistakes, constructive feedback, and experimentation are all part of the process. The goal is to build useful projects while learning how real teams collaborate.
