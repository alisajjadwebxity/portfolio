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
  return (
    <section id="projects" className="py-22 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white"> make an impact.</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to innovative tools that solve real-world
            problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <FaArrowUpRightFromSquare className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
