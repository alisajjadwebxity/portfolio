export const About = () => {
  return (
    <section id="about" className="py-22 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white"> from ideas to reality.</span>
            </h2>

            <div className="space-y-4 text-muted-foreground text-justify md:text-left animate-fade-in animation-delay-200">
              <p>
                I'm an experienced web developer with a strong history in custom plugin development, theme
                customization, performance optimization, and modern web application development.
              </p>
              <p>
                I've deep expertise in WordPress architecture, hooks, REST API integrations, along with JavaScript,
                React, and Next.js for building scalable, high-performance web applications.
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="glass rounded-2xl px-6 py-12 glow-border animate-fade-in animation-delay-300">
            <p className="text-lg font-medium italic text-foreground">
              "My mission is to create digital experiences that are not just functional, but truly delightful - products
              that users love to use and developers love to maintain."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
