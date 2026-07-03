import { motion } from "framer-motion";
import { skills, services } from "../data";
import { useState, useEffect } from "react";
import { 
  Server, 
  MapPin, 
  Activity, 
  Database,
  CloudLightning,
  Sparkles
} from "lucide-react";

const Services = () => {
  // Live Cape Town local clock
  const [timeStr, setTimeStr] = useState("");
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Africa/Johannesburg",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setTimeStr(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Live streaming simulated logs
  const [logs, setLogs] = useState<string[]>([
    "[12:00:00] System initialization complete.",
    "[12:00:01] Monitoring status on Amazon EC2 Fleets.",
    "[12:00:02] Listener registered: SQS job hunter queue.",
  ]);

  useEffect(() => {
    const messages = [
      "EC2-Fleet-Provisioner: Auto-scaled host pool (+8 nodes)",
      "Lambda-Processor: Handled JobHunter feed queue. Dur: 42ms",
      "Notion-Sync: DevHub CLI successfully synced local notes",
      "Cognito-Auth-Service: Handshake successful, token generated",
      "RDS-Postgres: Maintenance check completed, 0 slow queries",
      "SLA-Monitor: Ping OK. Operational availability 99.997%",
      "EC2-Patching: Auto-evaluated blockage checks on 142 hosts",
    ];

    const interval = setInterval(() => {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const time = new Date().toLocaleTimeString([], { hour12: false });
      setLogs((prev) => [`[${time}] ${randomMsg}`, ...prev.slice(0, 3)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Split skills into two lists for double marquee rows
  const midPoint = Math.ceil(skills.length / 2);
  const marqueeSkills1 = skills.slice(0, midPoint);
  const marqueeSkills2 = skills.slice(midPoint);

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Technical Dashboard
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl">
            An overview of my technical capabilities, architectural focus, and cloud experience.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: AWS & EC2 Core Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card col-span-1 md:col-span-2 flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 pointer-events-none">
              <Server size={140} className="text-primary-600" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Core Foundations
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Production Experience at AWS Scale
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed max-w-xl">
                As a cloud engineer in EC2 Managed Fleets, I helped build and maintain tools managing the life cycle of internal Amazon fleets. This involved writing robust microservices in Java, Python Flask, and React/TS dashboards to handle host provisioning, automated patching blockers, and service health checks under strict operational SLAs.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-mono text-gray-500 dark:text-gray-400">
              <span className="px-2 py-1 bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700">Managed Provisioning</span>
              <span className="px-2 py-1 bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700">Host Patching</span>
              <span className="px-2 py-1 bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700">CI/CD Pipelines</span>
            </div>
          </motion.div>

          {/* Card 2: Cape Town clock & availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bento-card col-span-1 flex flex-col justify-between bg-linear-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-950"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-mono">
                  <MapPin size={14} className="text-red-500" /> Cape Town, SA
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Active
                </span>
              </div>
              <h4 className="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wider font-mono">Local Time</h4>
              <div className="text-4xl md:text-5xl font-mono font-bold text-gray-900 dark:text-white mt-1 select-all">
                {timeStr || "12:00:00"}
              </div>
            </div>
            <div className="mt-6 border-t border-gray-200 dark:border-gray-800 pt-4 text-xs text-gray-500 dark:text-gray-450 leading-relaxed">
              Open to serverless contracting, full-time hybrid, or fully remote collaborations.
            </div>
          </motion.div>

          {/* Card 3: Observability Console (Simulated Logs) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bento-card col-span-1 md:col-span-2 flex flex-col justify-between bg-gray-950 border-gray-800 text-gray-200"
          >
            <div>
              <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-500 animate-pulse-slow" />
                  <span className="font-mono text-xs font-medium tracking-wider text-emerald-500">SYSTEM OBSERVABILITY STREAM</span>
                </div>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/30 border border-red-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/30 border border-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/30 border border-green-500" />
                </div>
              </div>

              {/* simulated metric tags */}
              <div className="grid grid-cols-3 gap-2 mb-4 font-mono text-center">
                <div className="bg-gray-900/80 p-2.5 rounded-lg border border-gray-850">
                  <div className="text-[10px] text-gray-500">Lambda SLA</div>
                  <div className="text-sm font-semibold text-emerald-400">99.99%</div>
                </div>
                <div className="bg-gray-900/80 p-2.5 rounded-lg border border-gray-850">
                  <div className="text-[10px] text-gray-500">Database</div>
                  <div className="text-sm font-semibold text-emerald-400">Healthy</div>
                </div>
                <div className="bg-gray-900/80 p-2.5 rounded-lg border border-gray-850">
                  <div className="text-[10px] text-gray-500">Avg Latency</div>
                  <div className="text-sm font-semibold text-sky-400">14 ms</div>
                </div>
              </div>

              <div className="font-mono text-xs space-y-1.5 bg-gray-900 p-3.5 rounded-lg border border-gray-850 overflow-hidden h-[96px] text-gray-400">
                {logs.map((log, index) => (
                  <motion.div
                    key={log}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className={index === 0 ? "text-emerald-400" : ""}
                  >
                    {log}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="mt-4 text-[10px] text-gray-500 font-mono flex items-center justify-between">
              <span>PROD_REGION: af-south-1</span>
              <span>AGENT: active</span>
            </div>
          </motion.div>

          {/* Card 4: Architecture Focus Split */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bento-card col-span-1 flex flex-col justify-between"
          >
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Architecture Focus Split</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-mono text-gray-650 dark:text-gray-300 mb-1">
                    <span>Serverless Backend</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-primary-600 dark:bg-primary-500 h-full rounded-full" style={{ width: "75%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono text-gray-650 dark:text-gray-300 mb-1">
                    <span>Cloud Infra (IaC)</span>
                    <span>15%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 dark:bg-blue-500 h-full rounded-full" style={{ width: "15%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono text-gray-650 dark:text-gray-300 mb-1">
                    <span>Frontend Integration</span>
                    <span>10%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-650 dark:bg-purple-500 h-full rounded-full" style={{ width: "10%" }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 text-xs font-mono text-gray-500">
              * Based on commit profiles and project hours.
            </div>
          </motion.div>

          {/* Card 5: Toolkit Infinite Scrolling Marquees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card col-span-1 md:col-span-3 !p-4 overflow-hidden relative bg-white/40 dark:bg-gray-900/30"
          >
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-gray-50 via-gray-50/50 to-transparent dark:from-gray-900 dark:via-gray-900/50 pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-gray-50 via-gray-50/50 to-transparent dark:from-gray-900 dark:via-gray-900/50 pointer-events-none z-10" />
            
            <div className="py-2 flex overflow-hidden whitespace-nowrap">
              <div className="flex animate-marquee min-w-full shrink-0 items-center justify-around gap-4">
                {marqueeSkills1.concat(marqueeSkills1).map((skill, index) => (
                  <span
                    key={`${skill}-row1-${index}`}
                    className="inline-block px-4 py-2 bg-white dark:bg-gray-800/90 text-sm font-medium rounded-xl border border-gray-200/80 dark:border-gray-700/80 text-gray-700 dark:text-gray-300 shadow-2xs shadow-black/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="py-2 flex overflow-hidden whitespace-nowrap">
              <div className="flex animate-marquee-reverse min-w-full shrink-0 items-center justify-around gap-4">
                {marqueeSkills2.concat(marqueeSkills2).map((skill, index) => (
                  <span
                    key={`${skill}-row2-${index}`}
                    className="inline-block px-4 py-2 bg-white dark:bg-gray-800/90 text-sm font-medium rounded-xl border border-gray-200/80 dark:border-gray-700/80 text-gray-700 dark:text-gray-300 shadow-2xs shadow-black/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

        {/* What I Do Section detailed below Bento */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Core Competencies</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Primary architectural solutions I implement</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-850 hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-250">
                    {index === 0 ? <Database size={20} /> : index === 1 ? <CloudLightning size={20} /> : <Server size={20} />}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2">
                    {service.title}
                  </h4>
                  <p className="text-sm text-gray-650 dark:text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
