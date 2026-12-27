# Portfolio Website Development Guidelines

## General Development Approach

- Before making changes, inspect the existing project structure, framework, dependencies, components, and styling conventions.
- Understand how the existing website works before modifying anything.
- Preserve the existing design identity, typography, color palette, spacing system, and visual consistency.
- Do not unnecessarily rewrite existing components or restructure the project.
- Reuse existing components, utilities, and dependencies whenever possible.
- Avoid introducing unnecessary dependencies.
- Write clean, maintainable, reusable, and production-quality code.

## Design and User Experience

- Aim for a modern, premium, polished portfolio experience.
- Prioritize visual hierarchy, balanced spacing, typography, and attention to detail.
- Avoid generic templates and predictable designs.
- Maintain consistency across all website sections.
- Ensure every section feels intentionally designed rather than independently styled.

## Responsive Design

- Ensure the website works properly on mobile, tablet, laptop, and desktop screens.
- Pay particular attention to viewport height and width.
- Avoid horizontal overflow, unnecessary scrolling, and layout shifts.
- Do not sacrifice mobile usability to achieve desktop visual effects.

## Animations and Interactions

- Use animation thoughtfully to improve the experience.
- Prefer smooth, sophisticated, purposeful animations over excessive effects.
- Inspect existing animation libraries before installing anything new.
- Consider Framer Motion / Motion and GSAP when appropriate.
- Use scroll-triggered animations where they improve storytelling.
- Avoid repetitive, generic fade-in animations across every section.
- Keep animations performant and avoid unnecessary JavaScript work.
- Respect prefers-reduced-motion accessibility preferences.
- Ensure content remains accessible if animations are disabled.
- Avoid animations that interfere with scrolling, navigation, or user interactions.

## Code Quality

- Use the existing framework and architectural patterns.
- Keep components modular and maintainable.
- Avoid duplicating code.
- Use semantic HTML and accessible interactions.
- Do not introduce console errors, broken layouts, or unnecessary CSS overrides.
- Do not remove existing functionality unless explicitly requested.

## Before Completing a Task

- Run the available linting, type-checking, and build commands where applicable.
- Check the modified sections at different viewport sizes.
- Verify animation behavior and accessibility.
- Report the files modified, dependencies added, and checks performed.
- Clearly mention anything that could not be tested.
