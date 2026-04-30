import { motion } from "framer-motion";
import { approach } from "../data";

const Approach = () => {
  return (
    <section id="approach" className="py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-4xl font-bold mb-12 text-gray-800 dark:text-gray-200">
            How I Work
          </h2>

          <div className="space-y-8">
            {approach.map((approachItem, index) => (
              <motion.div
                key={approachItem.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="card group hover:border-primary-600 dark:hover:border-primary-400 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg md:text-xl font-semibold text-primary-600 dark:text-primary-400">
                        {approachItem.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 border-l-3 border-primary-600 dark:border-primary-400 pl-4">
                  <p className="text-gray-600 dark:text-gray-300">
                    {approachItem.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Approach;
