import { motion } from "framer-motion";
import { skills, services } from "../data";
const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-4xl font-bold mb-8 text-gray-800 dark:text-gray-200">
            What I Do
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              {services.map((service, index) => (
                <motion.div
                  key={`${service.title}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card group hover:border-primary-600 dark:hover:border-primary-400 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-1">
                    <h4 className="text-lg text-primary-600 dark:text-primary-400 mb-2">
                      {service.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                    <p className="text-gray-600 dark:text-gray-300">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200">
                Skills & Technologies
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:border-primary-600 dark:hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
