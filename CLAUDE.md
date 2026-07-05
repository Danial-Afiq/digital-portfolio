# CLAUDE.md — Digital Portfolio Rebuild

## Project Goal

Rebuild Danial Afiq's personal portfolio into a polished, recruiter-friendly, visually distinctive portfolio website.

This should not look like a generic AI-generated developer portfolio. It should feel like a modern security-aware software engineer / cloud / DevOps portfolio with a command-center, security-lab, and technical dashboard aesthetic.

The site should be impressive at first glance, but still readable, professional, fast, responsive, and maintainable.

Live reference to improve from:
https://danial-afiq.github.io/digital-portfolio/

The existing site has a color scheme and hero direction that are acceptable, but the rest feels too plain, too wordy, too generic, and too AI-generated. Rebuild with stronger visuals, better spacing, more personality, and less dense text.

---

## User Context

Name: Danial Afiq  
Location: Singapore  
Education: Computer Science student at Singapore Management University  
Background:
- Polytechnic Diploma in Cybersecurity & Digital Forensics
- Computer Science undergraduate at SMU
- Interested in software engineering, cybersecurity, cloud, DevOps, and AI-assisted development
- Experience includes PwC internship, IHiS cybersecurity-related work, NS leadership in SPF, hackathons, and personal software projects
- Wants a portfolio that is credible for internships, junior tech roles, cybersecurity/cloud roles, and software engineering opportunities

The portfolio should present Danial as:
- Technical but still approachable
- Security-aware and cloud-curious
- Practical, project-driven, and learning fast
- Not trying too hard to look like a “10x engineer”
- More polished than a typical student portfolio

---

## Tech Stack

Use:
- Vite
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React or similar icon library
- Optional: lightweight custom SVGs, CSS grid visuals, terminal-inspired UI, project diagrams

Avoid:
- Heavy unnecessary dependencies
- Bloated animation libraries
- Over-engineered architecture
- Random UI kits that make the site look templated
- Excessive 3D unless it actually improves the design

The site should be deployable to GitHub Pages.

---

## Design Direction

Core vibe:
- Modern command center
- Security operations dashboard
- Developer lab
- Cloud infrastructure map
- Clean dark UI with tasteful glow and contrast
- Premium but not childish
- Technical but not cluttered

The site should feel closer to:
- A polished security/devtools landing page
- A personal technical dossier
- A recruiter-friendly interactive portfolio

It should not feel like:
- A generic Tailwind template
- A wall of text
- A fake cyberpunk hacker page
- A Dribbble concept that is unusable
- A flashy site with no substance

---

## Visual Requirements

Prioritize visual composition.

Use:
- Strong hero section with Danial's image/avatar area near the top
- Terminal/card/dashboard elements
- Project cards with visual previews, diagrams, screenshots, mock windows, or generated interface thumbnails
- Timeline that feels designed, not just a vertical list
- Skill stack presented visually, not as boring badges only
- Subtle grid backgrounds, radial glows, dotted patterns, code fragments, or network-map motifs
- Clear section hierarchy
- Short copy
- Strong spacing
- High contrast
- Responsive layouts

Avoid:
- Giant paragraphs
- Generic “Hi, I'm...” layout
- Too many meaningless buzzwords
- Overusing emojis
- Overusing animations
- Random gradients everywhere
- Fake metrics unless clearly framed as illustrative

Animations should be subtle:
- Smooth reveal on scroll
- Hover polish
- Terminal text animation if tasteful
- Microinteractions for cards
- No distracting constant motion

---

## Site Sections

Create these sections:

1. Hero
   - Strong first impression
   - Short intro
   - Clear role positioning
   - CTA buttons: View Projects, Contact, Resume
   - Visual element: command-center panel, terminal, profile image/card, or security dashboard composition

2. Featured Projects
   - 4 to 6 projects
   - Each project should have:
     - Title
     - Short punchy description
     - Tech stack
     - Visual preview/mockup
     - Outcome or what was learned
     - Links if available
   - Include projects such as:
     - Secure Folder desktop app
     - Digital portfolio
     - BrainHack / CDDC AI or cybersecurity work
     - EcoEats / IDP project
     - Other web/dev/security projects as placeholders if content is incomplete

3. Experience / Timeline
   - PwC internship
   - IHiS cybersecurity-related experience
   - Singapore Police Force NS leadership
   - SMU Computer Science
   - Hackathons / competitions
   - Keep it concise and scannable

4. Technical Stack
   - Frontend: React, TypeScript, Tailwind
   - Backend: Node.js, Express
   - Desktop: Electron
   - Cloud/DevOps: AWS, Docker, GitHub Actions
   - Cybersecurity: CTFs, secure coding, digital forensics background
   - AI tools: practical AI-assisted development

5. Security / Cloud Lab
   - A section that makes the site feel unique
   - Could be a dashboard-style “lab” showing areas of interest:
     - Cloud infrastructure
     - DevOps pipelines
     - Web security
     - AI-assisted development
     - CTF/hackathon work

6. About
   - Short, human, not too wordy
   - Emphasize practical curiosity, resilience, and technical growth
   - Avoid sounding like a corporate bio

7. Contact
   - GitHub
   - LinkedIn
   - Email
   - Resume link placeholder

Optional:
- Small interactive terminal component
- Project filtering
- Case study pages
- Resume page
- Blog/thoughts page only if it does not bloat the rebuild

---

## Content Style

Tone:
- Direct
- Confident but humble
- Specific
- Not cringe
- Not overly corporate
- Not filled with AI buzzwords

Bad copy:
> Passionate developer leveraging cutting-edge technologies to build innovative solutions.

Better copy:
> I build practical software with a security-first mindset — from encrypted desktop apps to cloud-aware web systems.

Use short blocks of text. Prefer visual scanning over long explanations.

---

## Implementation Instructions

Before editing:
1. Inspect the existing project structure.
2. Identify whether the repo should be refactored or rebuilt cleanly.
3. Preserve useful content only if it improves the final result.
4. Do not keep bad layout or generic sections out of inertia.

Then:
1. Create a clean component structure.
2. Put portfolio content in data files where appropriate.
3. Use reusable components for cards, sections, badges, timeline items, and project previews.
4. Make the design responsive from mobile to desktop.
5. Ensure accessibility:
   - Semantic HTML
   - Keyboard-friendly links/buttons
   - Good contrast
   - Meaningful alt text
6. Ensure performance:
   - No huge dependencies
   - No unnecessary re-renders
   - Optimized images/placeholders
7. Ensure deployment works on GitHub Pages.

---

## Design Quality Bar

Do not stop at “it works.”

The final site should satisfy these checks:
- Would this look credible beside strong student portfolios?
- Does the first screen make the visitor want to scroll?
- Is the design visually memorable without being gimmicky?
- Are the projects easy to understand within 5 seconds each?
- Does the site avoid dense walls of text?
- Does it look good on mobile?
- Would a recruiter quickly understand Danial's strengths?
- Would a technical interviewer see enough substance?

If the answer is no, revise.

---

## Important Constraints

- Do not invent fake achievements.
- Placeholders are acceptable only when clearly marked.
- Do not overclaim expertise.
- Do not make the site look like a senior engineer with 10 years of experience.
- Do not make everything neon green hacker-style.
- Do not create a bloated, fragile app.
- Prioritize tasteful design and maintainable code.

---

## Preferred Output

When implementing:
1. Briefly explain the visual direction chosen.
2. Make the actual code changes.
3. Run lint/build if available.
4. Fix errors.
5. Summarize what changed and what still needs manual content/assets.

The final result should be a complete portfolio rebuild, not just a cosmetic tweak.
