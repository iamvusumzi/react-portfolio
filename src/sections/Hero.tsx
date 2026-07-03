import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowDown,
  Github,
  Linkedin,
  Phone,
  Mail,
  FileText,
  Sparkles,
} from "lucide-react";
import { contactInfo } from "../data";
import { TypeAnimation } from "react-type-animation";
import { useEffect, useState } from "react";

const Hero = () => {
  const contactLinks = [
    { icon: <Github className="w-5 h-5" />, href: contactInfo.github, label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: contactInfo.linkedin, label: "LinkedIn" },
    { icon: <Mail className="w-5 h-5" />, href: `mailto:${contactInfo.email}`, label: "Email" },
    { icon: <Phone className="w-5 h-5" />, href: `tel:${contactInfo.phone}`, label: "Phone" },
    {
      icon: <FileText className="w-5 h-5" />,
      href: contactInfo.resume,
      label: "Resume",
    },
  ];

  const [isArrowVisible, setIsArrowVisible] = useState(true);

  // Mouse tracking for soft interactive glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsArrowVisible(scrollPosition < 100);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate coordinates relative to screen
      mouseX.set(e.clientX - 150); // Offset by half of blob size
      mouseY.set(e.clientY - 150);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-dot-grid dark:bg-dark-bg-dot-grid bg-white dark:bg-gray-950 transition-colors duration-300"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white dark:via-gray-950/40 dark:to-gray-950 pointer-events-none" />

      {/* Interactive Cursor Follower Glow Blob */}
      <motion.div
        className="hidden md:block absolute w-[300px] h-[300px] rounded-full bg-primary-500/10 dark:bg-primary-500/15 blur-3xl pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
        }}
      />

      {/* Background drifting glow blobs */}
      <motion.div
        className="absolute top-1/4 -left-20 w-80 h-80 bg-primary-400/20 dark:bg-primary-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-400/10 dark:bg-purple-500/5 rounded-full blur-3xl"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* ex-Amazon Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-linear-to-r from-amber-500/10 to-primary-500/10 dark:from-amber-400/15 dark:to-primary-500/15 border border-amber-500/20 dark:border-amber-400/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Ex-Amazon Web Services EC2
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4">
            <span className="bg-gradient-to-r from-primary-600 via-blue-600 to-indigo-600 dark:from-primary-400 dark:via-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Vusumzi Msengana
            </span>
          </h1>

          <div className="h-10 mb-6">
            <TypeAnimation
              sequence={[
                "Serverless Backend Engineer",
                1200,
                "AWS Systems Architect",
                1200,
                "Control Plane Design Specialist",
                1200,
              ]}
              wrapper="span"
              speed={50}
              className="text-lg sm:text-2xl font-mono text-gray-700 dark:text-gray-300"
              repeat={Infinity}
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            I build event-driven AWS serverless backends—Lambda, SQS, API Gateway—designed for 
            production reliability. Formed under the high-scale operational pressure of AWS EC2 Managed Fleets, 
            I prioritize self-healing systems, observability, and clean control planes.
          </motion.p>

          {/* Social Links & Resume button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <div className="flex gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/70 dark:bg-gray-900/60 backdrop-blur-xs border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-primary-500 dark:hover:border-primary-400 hover:text-primary-500 dark:hover:text-primary-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>

            <a
              href="#services"
              className="px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-medium shadow-md shadow-primary-500/10 hover:shadow-lg hover:shadow-primary-500/20 hover:-translate-y-0.5 transition-all duration-200"
            >
              View Technical Dashboard
            </a>
          </motion.div>
        </motion.div>
      </div>

      {isArrowVisible && (
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
        >
          <a
            href="#services"
            aria-label="Go to Services Section"
            className="flex flex-col items-center text-gray-400 hover:text-primary-500 transition-colors duration-200"
          >
            <ArrowDown className="w-5 h-5" />
            <span className="mt-1 text-xs font-mono tracking-wider">SCROLL</span>
          </a>
        </motion.div>
      )}
    </section>
  );
};

export default Hero;
