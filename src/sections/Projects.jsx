import { useLayoutEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
const projects = [
  {
    title: "BaysideCEU",
    description:
      "Developed an auditing platform featuring course schedules, audit reports, and an administrative workflow for submitting course completions to CEBroker for certification processing.",
    tags: ["Javascript", "React JS", "PHP", "Custom Auditing Solution", "CEBroker API"],
    image: "/portfolio/projects/baysideceu.png",
    link: "https://baysideceu.com/",
  },
  {
    title: "Chatflow",
    description:
      "A full-featured e-commerce solution with inventory management, payment processing, and analytics dashboard.",
    image: "/portfolio/projects/chatflow.png",
    tags: ["Langchain", "Next.js", "PostgreSQL", "Stripe", "Tailwind"],
    link: "https://chatflow.co/",
  },
  {
    title: "CEU Creations Inc",
    description:
      "Integrated Zoom Webinar hosting and attendance reporting APIs to track participant engagement and automate certification eligibility based on verified session durations.",
    tags: ["jQuery", "PHP", "Custom Events Solution", "WPEngine Migration", "Zoom API"],
    image: "/portfolio/projects/ceucreationsinc.png",
    link: "https://ceucreationsinc.com/",
  },
  {
    title: "Echelon Front",
    description:
      "Implemented a custom course enrollment workflow, optimized site performance through audits, and migrated the platform to Cloudways for improved reliability and speed.",
    tags: ["jQuery", "PHP", "Audit & Optimization", "Custom Enrollment", "Cloudways Migration"],
    image: "/portfolio/projects/echelonfront.png",
    link: "https://echelonfront.com/",
  },
  {
    title: "Elsistema USA",
    description:
      "Enhanced membership onboarding with custom PMPro workflows, interactive member location mapping, and a tailored job board to streamline community engagement.",
    tags: ["jQuery", "PHP", "Custom PMPro Add-on", "Custom Job Board"],
    image: "/portfolio/projects/elsistemausa.png",
    link: "https://elsistemausa.org/",
  },
  {
    title: "Etek Studio",
    description:
      "Built a web services agency website with custom pricing components, leveraging Bridge and WPBakery while providing migration and maintenance support.",
    tags: ["Javascript", "CSS", "HTML", "Maintenance", "Migration"],
    image: "/portfolio/projects/etekstudio.png",
    link: "https://www.etekstudio.com/",
  },
  {
    title: "Global Smooth System",
    description:
      "Resolved enrollment, login, and onboarding issues by implementing custom workflows while providing continuous maintenance to improve platform stability and usability.",
    tags: ["jQuery", "PHP", "Custom Enrollment Flow", "Maintenance"],
    image: "/portfolio/projects/globalsmoothsystem.png",
    link: "https://globalsmoothsystem.com/",
  },
  {
    title: "Habits Fitness Academy",
    description:
      "Configured affiliate management workflows, resolved platform issues, enhanced overall functionality, and integrated Stripe payouts to automate affiliate payment processing.",
    tags: ["jQuery", "PHP", "Affiliate Program", "Stripe API"],
    image: "/portfolio/projects/habitsfitnessacademy.png",
    link: "https://habitsfitnessacademy.com/",
  },
  {
    title: "Tukkuruk",
    description:
      "Developed a rental property platform with WooCommerce integration, e-signature workflows, booking management, and external property listing synchronization.",
    tags: ["Bootstrap", "jQuery", "PHP", "Migration", "Custom WooCommerce Add-on", "Rest API"],
    image: "/portfolio/projects/tukkuruk.png",
    link: "https://tukkuruk.com/",
  },
  {
    title: "XFactor Training Systems",
    description:
      "Built an online coaching platform with custom enrollments, coach interaction tools, practice notes, affiliate management, and Stripe-powered payment processing.",
    tags: ["jQuery", "PHP", "Stripe API", "Custom Business Logic"],
    image: "/portfolio/projects/xfactortrainingsystems.png",
    link: "https://xfactortrainingsystems.com/",
  },
];

export const Projects = () => {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [travelDistance, setTravelDistance] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const horizontalOffset = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -travelDistance]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const updateTravelDistance = () => {
      setTravelDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };

    updateTravelDistance();
    const resizeObserver = new ResizeObserver(updateTravelDistance);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-title"
      className="projects-section relative"
      style={{ "--projects-section-height": `${projects.length * 100}svh` }}
    >
      <div className="projects-pin relative">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

        <div className="projects-header container mx-auto px-6 text-center max-w-3xl relative z-10">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">Featured Work</span>
          <h2
            id="projects-title"
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground"
          >
            Projects that
            <span className="font-serif italic font-normal text-white"> make an impact.</span>
          </h2>
          <p className="text-muted-foreground">
            A selection of my recent work, from complex web applications to innovative tools that solve real-world
            problems.
          </p>
        </div>

        <div ref={viewportRef} className="projects-viewport relative z-10 w-full">
          <Motion.div ref={trackRef} className="projects-track" style={{ x: horizontalOffset }}>
            {projects.map((project, idx) => (
              <article key={project.link} className="project-panel group">
                <div className="project-layout container mx-auto w-full">
                  <div className="project-visual glass aspect-[2/1] overflow-hidden rounded-2xl border border-primary/20">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="project-copy flex min-w-0 flex-col items-start">
                    <span className="text-secondary-foreground text-xs font-medium tracking-[0.18em] uppercase">
                      Project {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-muted-foreground">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border/50 bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:border-primary/50 hover:text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} (opens in a new tab)`}
                      className="mt-6 inline-flex items-center gap-3 rounded-full border border-primary/50 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Visit project
                      <FaArrowUpRightFromSquare className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </Motion.div>
        </div>
      </div>
    </section>
  );
};
