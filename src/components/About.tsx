import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 relative" ref={ref}>
      {/* Animated background lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
        viewBox="0 0 1000 800"
      >
        <motion.path
          d="M 0 400 Q 250 300 500 400 T 1000 400"
          fill="none"
          stroke="hsl(187, 85%, 55%)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 2 }}
        />
        <motion.path
          d="M 0 500 Q 250 600 500 500 T 1000 500"
          fill="none"
          stroke="hsl(28, 90%, 60%)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 2, delay: 0.5 }}
        />
      </svg>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-center">
            About <span className="text-gradient-cyan-orange">Me</span>
          </h2>

          <motion.div
            className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 space-y-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a Chemical Engineering student with a growing passion for backend
              development and data-driven technologies. I work with Python, Django,
              Flask, HTML, CSS, and JavaScript, and I'm expanding into data analysis
              to apply it within industrial and chemical engineering applications.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              My engineering background gives me a strong analytical foundation, while
              software development gives me the ability to transform ideas into
              scalable tech solutions. I aim to merge both fields by creating smart
              systems that automate processes, enhance efficiency, and support
              data-driven decision-making in engineering environments.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm currently looking for an internship where I can apply my skills and
              grow in roles that combine programming, engineering, and data.
            </p>

            {/* Decorative elements */}
            <div className="flex justify-center gap-8 pt-8">
              <motion.div
                className="w-16 h-16 border-2 border-primary rounded-lg flex items-center justify-center"
                animate={{
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="text-2xl">⚗️</span>
              </motion.div>
              <motion.div
                className="w-16 h-16 border-2 border-secondary rounded-lg flex items-center justify-center"
                animate={{
                  rotate: [0, -90, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              >
                <span className="text-2xl">💻</span>
              </motion.div>
              <motion.div
                className="w-16 h-16 border-2 border-accent rounded-lg flex items-center justify-center"
                animate={{
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <span className="text-2xl">📊</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
