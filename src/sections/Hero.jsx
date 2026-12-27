import { Button } from "@/components/Button";
import { FaArrowRight, FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

export const Hero = () => {
  return (
    <section className="hero-section relative min-h-screen flex items-center overflow-hidden lg:min-h-[100svh] lg:pt-[5.5rem] lg:pb-4">
      {/* Bg */}
      <div className="absolute inset-0">
        <img src="/portfolio/hero-bg.jpg" alt="Hero image" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30).keys()].map((i) => (
          <div
            key={i}
            className="hero-particle absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${(i * 37.13) % 100}%`,
              top: `${(i * 61.7) % 100}%`,
              animation: `slow-drift ${15 + ((i * 7) % 20)}s ease-in-out infinite`,
              animationDelay: `${(i * 1.7) % 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10 lg:py-0">
        <div className="grid lg:grid-cols-[1.5fr_0.7fr] gap-12 items-center xl:grid-cols-[1.2fr_0.8fr]">
          {/* Left Column - Text Content */}
          <div className="space-y-8 lg:space-y-6">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Full Stack Web Developer
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Crafting <span className="text-primary">digital</span>
                <br />
                experiences with
                <br />
                <span className="font-serif italic font-normal text-white">precision.</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg text-justify md:text-left animate-fade-in animation-delay-200">
                Hi, I'm Ali Sajjad - a web developer specializing in Generative AI, JavaScript, and WordPress. I build
                scalable, performant web applications that users love.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <AnimatedBorderButton>
                Contact Me <FaArrowRight className="w-5 h-5" />
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                { icon: FaGithub, href: "https://github.com/alisajjad57" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/alisajjad57/" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relatice animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div className="relative rounded-3xl p-2">
                <img
                  src="/portfolio/profile-photo.png"
                  alt="Ali Sajjad"
                  className="w-full aspect-[4/5] object-contain rounded-2xl lg:max-h-[min(68svh,34rem)]"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">Available for work</span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="absolute top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">6+</div>
                  <div className="text-xs text-muted-foreground">Years Exp.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
