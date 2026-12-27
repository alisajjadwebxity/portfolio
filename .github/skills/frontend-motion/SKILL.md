---
name: frontend-motion
description: Design and implement sophisticated, creative, responsive, and performant animations for portfolio websites using GSAP, Framer Motion, Motion, CSS animations, and SVG. Use when creating or improving scroll-based animations, interactive experiences, timelines, visual storytelling, and animated portfolio sections.
---

# Frontend Motion Design Skill

## Objective

Create visually impressive, polished, and meaningful animations that enhance the storytelling and user experience of a professional portfolio website.

Do not treat animations as decorative effects only. They should communicate relationships, progression, transitions, and visual hierarchy.

## 1. Understand Before Implementing

Before implementing an animation:

1. Inspect the existing component and its surrounding sections.
2. Understand the website's visual identity and design language.
3. Identify the purpose of the animation.
4. Consider how the animation should behave on different screen sizes.
5. Review existing dependencies and animation implementations.
6. Choose an animation approach that best fits the experience.

Do not immediately default to GSAP or Framer Motion.

## 2. Animation Libraries

Consider the following technologies:

- GSAP for advanced timelines, complex sequences, SVG animations, and scroll-driven storytelling.
- Framer Motion / Motion for React for declarative component animations, transitions, and interactive UI.
- CSS animations for lightweight transitions and simple visual effects.
- SVG and JavaScript for custom paths, illustrations, and motion graphics.

Choose the most appropriate technology based on the existing architecture.

Avoid installing multiple animation libraries when one is sufficient.

## 3. Creative Direction

Think beyond conventional animations.

Consider creative concepts such as:

- Elements following curved or organic motion paths.
- Animated SVG illustrations.
- Interactive timelines.
- Scroll-controlled visual storytelling.
- Connected visual elements and animated paths.
- Subtle parallax and depth.
- Animated transitions between different stages.
- Motion that communicates progression and professional growth.

These are creative possibilities, not mandatory effects.

Do not implement the same visual pattern repeatedly.

## 4. Experience Section

When animating an experience or career timeline:

- Make the progression of professional experience visually clear.
- Consider a central or side-aligned timeline.
- Explore creative ways to connect different experience entries.
- Use scroll-triggered animations when they provide meaningful storytelling.
- Consider animated paths, moving visual indicators, or illustrative elements.
- Keep the experience entries readable throughout the animation.
- Ensure the animation complements the actual content rather than distracting from it.

Do not automatically use a paper airplane, dotted line, or any other specific illustration.

Treat visual references as inspiration rather than implementation requirements.

Develop a concept that fits the portfolio's personality and content.

## 5. Performance

- Animate transform and opacity where practical.
- Avoid unnecessary layout recalculations.
- Avoid expensive scroll listeners.
- Clean up animation timelines, ScrollTriggers, and event listeners.
- Prevent duplicate animation initialization.
- Avoid unnecessary React re-renders.
- Ensure animations work correctly during resizing and navigation.
- Do not create excessive motion.

## 6. Responsive Behavior

- Design animations for desktop, tablet, and mobile.
- Simplify complex animations on smaller devices when necessary.
- Avoid oversized illustrations and paths that cause horizontal overflow.
- Ensure scroll-based animations do not make content inaccessible.
- Make sure the layout remains usable if animations are disabled.

## 7. Accessibility

- Respect the prefers-reduced-motion media preference.
- Provide a meaningful static presentation when motion is reduced.
- Never make important information available only through animation.
- Avoid flashing effects and distracting continuous movement.

## 8. Implementation Process

Follow this workflow:

1. Analyze the section and its content.
2. Explore possible animation concepts.
3. Select the most suitable concept based on visual quality, usability, and performance.
4. Briefly explain the proposed concept before implementing it.
5. Implement using the existing project architecture.
6. Test responsive behavior and reduced-motion preferences.
7. Verify cleanup and performance.
8. Report the implementation and any limitations.

Prioritize originality, visual storytelling, and a premium user experience.
