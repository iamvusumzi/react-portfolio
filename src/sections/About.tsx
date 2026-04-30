import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-4xl font-bold mb-12 text-gray-800 dark:text-gray-200">
            About Me
          </h2>
          <div className="flex flex-col gap-8">
            <p className="text-gray-600 dark:text-gray-300">
              I'm a backend and cloud engineer based in Cape Town, South Africa,
              with a{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                BSc in Computer Science
              </span>{" "}
              from the University of the Western Cape.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              My professional foundation was built at Amazon Web Services, where
              I was part of the Managed Fleets organisation under EC2 Core. My
              team was the front office of a platform that managed internal
              Amazon fleets at scale — handling host provisioning, patching, and
              migrations for internal customers across multiple regions.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              I owned and contributed to a suite of systems: a{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                Ruby on Rails
              </span>{" "}
              self-service portal, a{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                React
              </span>{" "}
              and{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                TypeScript
              </span>{" "}
              global dashboard backed by a{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                Python Flask API
              </span>{" "}
              , a{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                Java
              </span>{" "}
              -based cron service that evaluated host mutation blockages and
              auto-generated customer tickets, and a metadata service. On-call
              rotations meant I was responsible for{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                CI/CD pipelines
              </span>
              , operational metrics,{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                SLA management
              </span>
              , and keeping systems healthy — weekly.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              That experience shaped how I build today.{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                Observability
              </span>
              , automated{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                error handling
              </span>
              , self-service tooling, and{" "}
              <span className=" text-primary-600 dark:text-primary-400">
                operational discipline
              </span>{" "}
              aren't practices I learned from a course — they're habits formed
              under production pressure.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Post-AWS, I've channelled that same mindset into building my own
              SaaS products — JobHunter, SupportDesk, and BidCure — each
              designed with the same platform thinking I developed at Amazon.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
