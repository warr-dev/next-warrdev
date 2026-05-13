# Portfolio Website Specs

## Summary
Build a polished one-page portfolio website using the existing Next.js app in this project. The site targets hiring managers and positions the owner as a full-stack developer. The first version uses placeholder content managed from a central TypeScript data file, with real admin/database editing planned for a later phase.

## Audience
Hiring managers and recruiters reviewing the developer's skills, projects, and contact links.

## Visual Direction
Clean developer portfolio:

- Modern and professional
- Easy to scan
- Responsive across mobile, tablet, and desktop
- Technical concise copy
- No personal photo required for v1

## Site Structure
Single-page portfolio with sections:

- Hero
- Projects
- Skills
- About / Experience
- Contact

## Content Model
Use placeholder content for now. Store editable content in a central data file such as:

`app/data/portfolio.ts`

Content should include:

- Name
- Role headline
- Short bio
- Email
- GitHub link
- LinkedIn link
- Optional resume link
- 3 featured projects
- Skills grouped by category
- About or experience bullets

## Hero Section
Include:

- Name placeholder
- Full-stack developer headline
- Short value statement
- CTA links:
  - View Projects
  - Contact
  - GitHub / LinkedIn

## Projects Section
Show 3 project cards.

Each project should include:

- Project name
- Short description
- Tech stack badges
- GitHub link placeholder
- Live demo link placeholder

## Skills Section
Group skills into:

- Frontend
- Backend
- Database / Cloud
- Tools

## About Section
Use concise credibility bullets focused on:

- Full-stack development
- Problem solving
- Building maintainable web apps
- Learning and improving systems

## Contact Section
Use links only, no form in v1:

- Email
- GitHub
- LinkedIn
- Optional resume

## Admin Roadmap
V1 does not include a real admin dashboard.

Future version may add:

- Password-protected admin page
- Database-backed content
- CRUD editing for profile, projects, skills, and links
- Environment-based admin password

## Technical Stack
Use the existing project stack:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS

Do not add auth, database, or CMS dependencies in v1.

## Testing Checklist
Before completion of the portfolio implementation:

- Run `npm run lint`
- Run `npm run build`
- Start the dev server with `npm run dev`
- Check responsive layout
- Check section navigation
- Check placeholder links
- Check metadata title and description

## Assumptions
- Target role is full-stack developer.
- Main audience is hiring managers.
- First version is one page.
- Contact uses links only.
- Content is placeholder-based.
- Admin/database editing comes later.
