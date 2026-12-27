import { useLayoutEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion, useScroll } from "framer-motion";

const experiences = [
  {
    period: "2025 - Present",
    role: "Projects Lead / Senior Plugin Developer",
    company: "WooNinjas",
    description:
      "Leading and contributing to the development of custom projects while managing team tasks, project requirements, resources, and delivery timelines for projects. Developing solutions using modern frameworks, along with AI-powered applications featuring LLM integrations, RAG pipelines, vector databases, and intelligent search capabilities.",
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "PHP",
      "WordPress",
      "PostgreSQL",
      "Supabase",
      "Neon",
      "Langchain",
      "Generative AI",
    ],
    current: true,
  },
  {
    period: "2024 - 2025",
    role: "Plugin Developer",
    company: "WooNinjas",
    description:
      "Built large-scale custom development projects from concept to deployment, building reliable solutions while managing complex requirements and meeting tight deadlines. Supported clients by troubleshooting technical issues, resolving challenges, and developing custom plugins to meet their business needs.",
    technologies: [
      "Tailwind CSS",
      "jQuery",
      "React",
      "Node.js",
      "PHP",
      "WordPress",
      "Python",
      "PostgreSQL",
      "Docker",
      "Linux",
    ],
    current: false,
  },
  {
    period: "2023 - 2024",
    role: "WordPress Developer",
    company: "eTekStudio",
    description:
      "Developed responsive, pixel-perfect WordPress websites from Figma, and XD designs. Collaborated with teams to deliver custom client solutions, optimize performance, and resolve complex technical issues.",
    technologies: ["jQuery", "React", "PHP", "MySQL", "WordPress", "Shopify"],
    current: false,
  },
  {
    period: "2020 - 2023",
    role: "Freelance Developer",
    company: "Self-Employed",
    description:
      "Delivered custom web solutions for small businesses and startups. Built websites and applications, handling everything from design to deployment.",
    // points: [
    //   "Worked with clients to understand their requirements and provide solutions.",
    //   "Engineered scalable full-stack web applications with secure API integrations, and optimized architectures.",
    //   "Improved search engine rankings through technical SEO.",
    // ],
    technologies: ["JavaScript", "React", "PHP", "WordPress"],
    current: false,
  },
];

export const Experience = () => {
  const timelineRef = useRef(null);
  const [timelinePath, setTimelinePath] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });

  useLayoutEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const updatePath = () => {
      const bounds = timeline.getBoundingClientRect();
      const markers = [...timeline.querySelectorAll("[data-career-marker]")];
      const points = markers.map((marker) => {
        const markerBounds = marker.getBoundingClientRect();
        return {
          x: markerBounds.left - bounds.left + markerBounds.width / 2,
          y: markerBounds.top - bounds.top + markerBounds.height / 2,
        };
      });

      const bend = Math.min(30, Math.max(6, bounds.width * 0.04));
      const path = points.reduce((commands, point, index) => {
        if (index === 0) return `M ${point.x} ${point.y}`;

        const previous = points[index - 1];
        const direction = index % 2 === 0 ? -1 : 1;
        const distance = point.y - previous.y;
        const curve = bend * direction;

        return `${commands} C ${previous.x + curve} ${previous.y + distance * 0.35}, ${point.x + curve} ${point.y - distance * 0.35}, ${point.x} ${point.y}`;
      }, "");

      setTimelinePath({ width: bounds.width, height: bounds.height, path });
    };

    updatePath();
    const resizeObserver = new ResizeObserver(updatePath);
    resizeObserver.observe(timeline);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section id="experience" className="experience-section py-22 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Experience that <span className="font-serif italic font-normal text-white"> speaks volumes.</span>
          </h2>

          <p
            className="text-muted-foreground text-justify md:text-left
           animate-fade-in animation-delay-200"
          >
            A timeline of my professional growth, from curious beginner to senior engineer leading teams and building
            products at scale.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative" ref={timelineRef}>
          {timelinePath && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              viewBox={`0 0 ${timelinePath.width} ${timelinePath.height}`}
              preserveAspectRatio="none"
            >
              <Motion.path
                d={timelinePath.path}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.16"
                style={{ pathLength: prefersReducedMotion ? 1 : scrollYProgress }}
              />
              <Motion.path
                d={timelinePath.path}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength: prefersReducedMotion ? 1 : scrollYProgress }}
              />
            </svg>
          )}

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative grid md:grid-cols-2 gap-8">
                {/* Timeline Dot */}
                <div
                  data-career-marker
                  className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10"
                >
                  {exp.current && <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />}
                </div>

                {/* Content */}
                <div className={`pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">{exp.period}</span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4 text-justify md:text-left">{exp.description}</p>
                    {exp.points && (
                      <ul className="text-sm text-muted-foreground mt-4 list-disc list-inside">
                        {exp.points.map((point, pointIdx) => (
                          <li key={pointIdx}>{point}</li>
                        ))}
                      </ul>
                    )}
                    <div className={`flex flex-wrap gap-2 mt-4 ${idx % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.technologies.map((tech, techIdx) => (
                        <span key={techIdx} className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
