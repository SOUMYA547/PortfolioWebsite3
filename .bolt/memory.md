# Project memory

## Product intent & audience

- Personal portfolio website for Soumya (GitHub: SOUMYA547)
- Showcases technical projects (AI/ML, security, deep learning) with descriptions, tech stacks, and GitHub links
- Includes downloadable resume and profile photo
- Audience: recruiters, hiring managers, collaborators

## Brand personality & voice

- Professional, technically credible, visually polished
- Content is concise, achievement-oriented (bullet points, structured project entries)

## Visual design & UX direction

- Hero section with profile photo and prominent "Download Resume" CTA
- Top-right navbar "Resume" button for quick download
- Projects section: card/entry format with title, bullet description, stack tags, GitHub link
- Tailwind CSS for styling, Lucide React for icons
- Builds with Vite; React hooks used throughout

## Decisions, constraints & rationale

- Single canonical resume PDF used by all download buttons (avoid multiple/outdated references)
- New projects are appended without removing existing ones
- Resume file stored locally (e.g., `Resume_9.pdf` in public/assets)
- Avoid installing extra UI/theme/icon packages; stick to template defaults
- Build must pass after changes

## Open questions & assumptions

- Exact placement/styling of new project entries vs. existing ones not fully specified — assumed appended to projects list
- Resume filename may change in future; keep references centralized
- Profile photo path assumed updated to new supplied image