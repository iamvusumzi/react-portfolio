import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Layers,
  Database,
  Terminal as TerminalIcon,
  Play,
  Laptop,
  HelpCircle,
  Cpu,
  Globe
} from "lucide-react";
import { projects, contactInfo } from "../data";

// AWS Sim logs
interface LogEntry {
  timestamp: string;
  source: "CLIENT" | "APIGW" | "SQS" | "LAMBDA" | "RDS" | "SYS";
  message: string;
  type: "info" | "success" | "warning";
}

// Terminal commands history
interface CommandHistory {
  cmd: string;
  output: React.ReactNode;
}

const Approach = () => {
  const [activeTab, setActiveTab] = useState<"aws" | "cli">("aws");
  
  // ----------------------------------------------------
  // AWS SIMULATOR STATE
  // ----------------------------------------------------
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [sqsCount, setSqsCount] = useState(0);
  const [simLogs, setSimLogs] = useState<LogEntry[]>([
    { timestamp: "12:00:00", source: "SYS", message: "Control plane simulator initialized. Ready to execute.", type: "info" }
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const simLogsContainerRef = useRef<HTMLDivElement>(null);

  const addLog = (source: LogEntry["source"], message: string, type: LogEntry["type"] = "info") => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setSimLogs((prev) => [...prev, { timestamp: time, source, message, type }]);
  };

  useEffect(() => {
    if (simLogsContainerRef.current) {
      simLogsContainerRef.current.scrollTo({
        top: simLogsContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [simLogs]);

  const runAwsSimulation = async () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimLogs([]);
    
    // Step 0: Client Dispatch
    setActiveStep(0);
    addLog("CLIENT", "User clicked 'Run Job Analysis'. Dispatched POST /score.", "info");
    await new Promise((r) => setTimeout(r, 1200));

    // Step 1: API Gateway
    setActiveStep(1);
    addLog("APIGW", "Route matched: /score. Cors OK. Rate limiter checked (0.01% quota). Proxying to SQS.", "info");
    await new Promise((r) => setTimeout(r, 1200));

    // Step 2: SQS Queue
    setActiveStep(2);
    setSqsCount(1);
    addLog("SQS", "Event queued. MessageId: SQS-1df52b. Queue size: 1.", "success");
    await new Promise((r) => setTimeout(r, 1400));

    // Step 3: AWS Lambda
    setActiveStep(3);
    setSqsCount(0);
    addLog("LAMBDA", "Triggered by SQS batch size 1. Fetching resume, generating Gemini prompt.", "info");
    await new Promise((r) => setTimeout(r, 1500));
    addLog("LAMBDA", "Gemini API evaluated scoring index. Output matching rate: 94%.", "success");
    await new Promise((r) => setTimeout(r, 1000));

    // Step 4: RDS database
    setActiveStep(4);
    addLog("RDS", "INSERT INTO analysis_records VALUES (...) confirmed.", "success");
    await new Promise((r) => setTimeout(r, 1200));

    // Finish
    setActiveStep(null);
    addLog("SYS", "Serverless pipeline execution completed successfully. Total duration: 180ms.", "success");
    setIsSimulating(false);
  };

  // ----------------------------------------------------
  // CLI TERMINAL STATE
  // ----------------------------------------------------
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<CommandHistory[]>([
    {
      cmd: "welcome",
      output: (
        <div className="text-gray-400 text-xs sm:text-sm">
          <p className="text-primary-400 font-bold mb-1">iamvusumzi.sh v1.0.0 console</p>
          <p>Type <span className="text-yellow-400 font-mono">help</span> to view lists of available actions, or click the quick command shortcuts below.</p>
        </div>
      )
    }
  ]);
  const terminalHistoryContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalHistoryContainerRef.current) {
      terminalHistoryContainerRef.current.scrollTo({
        top: terminalHistoryContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [terminalHistory]);

  const handleCommand = (commandText: string) => {
    const trimmed = commandText.trim().toLowerCase();
    if (!trimmed) return;

    let output: React.ReactNode = "";

    switch (trimmed) {
      case "help":
        output = (
          <div className="text-gray-300 font-mono space-y-1">
            <p className="text-primary-400 font-semibold">Available Commands:</p>
            <p>  <span className="text-yellow-400">about</span>    - Display summary of professional background</p>
            <p>  <span className="text-yellow-400">skills</span>   - List core programming languages and cloud tools</p>
            <p>  <span className="text-yellow-400">projects</span> - Display list of featured engineering work</p>
            <p>  <span className="text-yellow-400">contact</span>  - View email, phone, and links</p>
            <p>  <span className="text-yellow-400">clear</span>    - Clear console display</p>
          </div>
        );
        break;
      case "clear":
        setTerminalHistory([]);
        setTerminalInput("");
        return;
      case "about":
        output = (
          <div className="text-gray-300 space-y-2 leading-relaxed">
            <p><span className="text-primary-400 font-bold">Vusumzi Msengana</span> - Backend & Cloud Architect.</p>
            <p>Cape Town native, Computer Science graduate. Ex-AWS EC2 Managed Fleets engineer, where I owned systems handling host patching, provisioning workflows, and scaling automation for internal Amazon fleets.</p>
          </div>
        );
        break;
      case "skills":
        output = (
          <div className="text-gray-300 space-y-1">
            <p className="text-primary-400 font-semibold">Languages & Frameworks:</p>
            <p>  Java (Spring Boot), Python (Flask/FastAPI), JavaScript, TypeScript, Ruby on Rails</p>
            <p className="text-primary-400 font-semibold mt-2">Cloud Infrastructure:</p>
            <p>  AWS (Lambda, SQS, API Gateway, EC2, RDS, Cognito, CloudFront), Terraform, Docker, Git</p>
          </div>
        );
        break;
      case "projects":
        output = (
          <div className="text-gray-300 space-y-3">
            {projects.map((proj) => (
              <div key={proj.title} className="border-l-2 border-primary-500 pl-3 py-0.5">
                <p className="font-semibold text-primary-400">{proj.title}</p>
                <p className="text-xs text-gray-400">{proj.description}</p>
                <p className="text-[10px] text-gray-500 font-mono mt-1">Stack: {proj.tech.join(", ")}</p>
              </div>
            ))}
          </div>
        );
        break;
      case "contact":
        output = (
          <div className="text-gray-300 space-y-1">
            <p>Email: <a href={`mailto:${contactInfo.email}`} className="text-primary-400 underline">{contactInfo.email}</a></p>
            <p>Phone: <span className="text-gray-400">{contactInfo.phone}</span></p>
            <p>GitHub: <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="text-primary-400 underline">github.com/iamvusumzi</a></p>
            <p>LinkedIn: <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary-400 underline">linkedin.com/in/iamvusumzi</a></p>
          </div>
        );
        break;
      default:
        output = (
          <p className="text-red-400 font-mono">
            Command not found: '{trimmed}'. Type <span className="underline">help</span> to view commands.
          </p>
        );
    }

    setTerminalHistory((prev) => [...prev, { cmd: commandText, output }]);
    setTerminalInput("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(terminalInput);
  };

  return (
    <section id="approach" className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300 relative">
      <div className="section-container">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Interactive Playground
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Interact directly with my cloud architecture blueprints or terminal console to explore my backend development methods.
          </p>
        </motion.div>

        {/* Tab selection */}
        <div className="flex justify-center gap-3 mb-8">
          <button
            onClick={() => setActiveTab("aws")}
            className={`px-5 py-2.5 rounded-xl font-mono text-sm border transition-all duration-200 flex items-center gap-2 ${
              activeTab === "aws"
                ? "bg-primary-600 border-primary-600 text-white shadow-md shadow-primary-500/20"
                : "bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-700"
            }`}
          >
            <Cpu size={16} />
            AWS Control Plane
          </button>
          <button
            onClick={() => setActiveTab("cli")}
            className={`px-5 py-2.5 rounded-xl font-mono text-sm border transition-all duration-200 flex items-center gap-2 ${
              activeTab === "cli"
                ? "bg-primary-600 border-primary-600 text-white shadow-md shadow-primary-500/20"
                : "bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-700"
            }`}
          >
            <TerminalIcon size={16} />
            Interactive CLI
          </button>
        </div>

        {/* Main Terminal Window Frame */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-gray-950 border border-gray-800 shadow-2xl overflow-hidden">
          
          {/* Windows-style Header bar */}
          <div className="bg-gray-900 border-b border-gray-850 px-4 py-3.5 flex items-center justify-between">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/40 border border-red-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500/40 border border-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/40 border border-emerald-500" />
            </div>
            <div className="text-gray-500 dark:text-gray-400 font-mono text-xs select-none">
              {activeTab === "aws" ? "vusumzi-serverless-architecture.sh" : "visitor@iamvusumzi.sh:~"}
            </div>
            <div className="w-12 h-2" />
          </div>

          <div className="p-4 sm:p-6 min-h-[380px] max-h-[500px] overflow-y-auto relative">
            <AnimatePresence mode="wait">
              {activeTab === "aws" ? (
                // ----------------------------------------------------
                // AWS LIVE PIPELINE SIMULATOR RENDER
                // ----------------------------------------------------
                <motion.div
                  key="aws-sim"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-full text-gray-300"
                >
                  {/* Nodes layout column */}
                  <div className="lg:col-span-3 flex flex-col justify-center space-y-8 py-4 relative">
                    
                    {/* Node 0: Client Browser */}
                    <div className="flex items-center gap-4 relative">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                        activeStep === 0 
                          ? "bg-primary-500/20 border-primary-500 shadow-[0_0_15px_rgba(14,165,233,0.3)] text-primary-400 scale-105" 
                          : "bg-gray-900 border-gray-800 text-gray-500"
                      }`}>
                        <Laptop size={22} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold font-mono">1. Client Trigger</h4>
                        <p className="text-xs text-gray-500">Visitor runs job score audit</p>
                      </div>
                    </div>

                    {/* Node 1: API Gateway */}
                    <div className="flex items-center gap-4 relative">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                        activeStep === 1 
                          ? "bg-primary-500/20 border-primary-500 shadow-[0_0_15px_rgba(14,165,233,0.3)] text-primary-400 scale-105" 
                          : "bg-gray-900 border-gray-800 text-gray-500"
                      }`}>
                        <Globe size={22} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold font-mono">2. API Gateway</h4>
                        <p className="text-xs text-gray-500">Quota authentication & routing</p>
                      </div>
                    </div>

                    {/* Node 2: SQS Queue */}
                    <div className="flex items-center gap-4 relative">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                        activeStep === 2 
                          ? "bg-primary-500/20 border-primary-500 shadow-[0_0_15px_rgba(14,165,233,0.3)] text-primary-400 scale-105" 
                          : "bg-gray-900 border-gray-800 text-gray-500"
                      }`}>
                        <Layers size={22} />
                        {sqsCount > 0 && (
                          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-500 text-gray-950 font-bold font-mono text-[10px] rounded-full flex items-center justify-center animate-bounce">
                            {sqsCount}
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold font-mono">3. SQS Message Queue</h4>
                        <p className="text-xs text-gray-500">Asynchronous throttling buffer</p>
                      </div>
                    </div>

                    {/* Node 3: AWS Lambda */}
                    <div className="flex items-center gap-4 relative">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                        activeStep === 3 
                          ? "bg-primary-500/20 border-primary-500 shadow-[0_0_15px_rgba(14,165,233,0.3)] text-primary-400 scale-105" 
                          : "bg-gray-900 border-gray-800 text-gray-500"
                      }`}>
                        <Zap size={22} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold font-mono">4. AWS Lambda Execution</h4>
                        <p className="text-xs text-gray-500">Python processor & Gemini scoring</p>
                      </div>
                    </div>

                    {/* Node 4: RDS DB */}
                    <div className="flex items-center gap-4 relative">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                        activeStep === 4 
                          ? "bg-primary-500/20 border-primary-500 shadow-[0_0_15px_rgba(14,165,233,0.3)] text-primary-400 scale-105" 
                          : "bg-gray-900 border-gray-800 text-gray-500"
                      }`}>
                        <Database size={22} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold font-mono">5. PostgreSQL (RDS)</h4>
                        <p className="text-xs text-gray-500">Relational record storage</p>
                      </div>
                    </div>

                  </div>

                  {/* Simulator logs column */}
                  <div className="lg:col-span-2 flex flex-col justify-between bg-gray-900 border border-gray-850 rounded-xl p-4 font-mono text-xs">
                    <div>
                      <div className="flex justify-between items-center border-b border-gray-850 pb-2 mb-3">
                        <span className="text-[10px] uppercase font-bold text-gray-500">Simulator Logs</span>
                        <span className={`w-2 h-2 rounded-full ${isSimulating ? "bg-amber-500 animate-ping" : "bg-emerald-500"}`} />
                      </div>

                      <div ref={simLogsContainerRef} className="space-y-2 h-[260px] overflow-y-auto text-gray-400 pr-1">
                        {simLogs.map((log, index) => (
                          <div key={`${log.message}-${index}`} className="leading-relaxed">
                            <span className="text-gray-650">[{log.timestamp}]</span>{" "}
                            <span className={`font-semibold ${
                              log.source === "CLIENT" ? "text-cyan-400" :
                              log.source === "APIGW" ? "text-blue-400" :
                              log.source === "SQS" ? "text-amber-400" :
                              log.source === "LAMBDA" ? "text-purple-400" :
                              log.source === "RDS" ? "text-teal-400" : "text-emerald-400"
                            }`}>{log.source}</span>:{" "}
                            <span className={log.type === "success" ? "text-emerald-400" : log.type === "warning" ? "text-red-400" : "text-gray-300"}>
                              {log.message}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={runAwsSimulation}
                      disabled={isSimulating}
                      className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-650 hover:bg-emerald-600 disabled:bg-gray-800 disabled:text-gray-500 text-white font-semibold transition-all duration-200"
                    >
                      <Play size={14} />
                      {isSimulating ? "Executing serverless call..." : "Send Request Trigger"}
                    </button>
                  </div>

                </motion.div>
              ) : (
                // ----------------------------------------------------
                // RETRO CLI TERMINAL RENDER
                // ----------------------------------------------------
                <motion.div
                  key="cli-terminal"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="font-mono text-sm text-gray-300 flex flex-col justify-between h-[360px]"
                >
                  <div ref={terminalHistoryContainerRef} className="space-y-4 overflow-y-auto max-h-[300px] pr-1 mb-4">
                    {terminalHistory.map((item, index) => (
                      <div key={index} className="space-y-1.5">
                        {item.cmd !== "welcome" && (
                          <div className="flex items-center gap-1.5 text-gray-400">
                            <span>visitor@iamvusumzi.sh:~$</span>
                            <span className="text-yellow-400 font-semibold">{item.cmd}</span>
                          </div>
                        )}
                        <div className="text-gray-350">{item.output}</div>
                      </div>
                    ))}
                  </div>

                  {/* Terminal quick buttons triggers */}
                  <div className="border-t border-gray-850 pt-3">
                    <div className="flex flex-wrap gap-2 mb-3 text-xs">
                      <span className="text-gray-500 flex items-center gap-1"><HelpCircle size={12} /> Click:</span>
                      <button type="button" onClick={() => handleCommand("about")} className="px-2 py-0.5 rounded bg-gray-900 hover:bg-gray-850 text-yellow-400 border border-gray-800">about</button>
                      <button type="button" onClick={() => handleCommand("skills")} className="px-2 py-0.5 rounded bg-gray-900 hover:bg-gray-850 text-yellow-400 border border-gray-800">skills</button>
                      <button type="button" onClick={() => handleCommand("projects")} className="px-2 py-0.5 rounded bg-gray-900 hover:bg-gray-850 text-yellow-400 border border-gray-800">projects</button>
                      <button type="button" onClick={() => handleCommand("contact")} className="px-2 py-0.5 rounded bg-gray-900 hover:bg-gray-850 text-yellow-400 border border-gray-800">contact</button>
                      <button type="button" onClick={() => handleCommand("clear")} className="px-2 py-0.5 rounded bg-gray-900 hover:bg-gray-850 text-gray-400 border border-gray-800">clear</button>
                    </div>

                    <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                      <span className="text-gray-500 text-xs sm:text-sm shrink-0">visitor@iamvusumzi.sh:~$</span>
                      <input
                        type="text"
                        value={terminalInput}
                        onChange={(e) => setTerminalInput(e.target.value)}
                        placeholder="type 'help' or command..."
                        className="grow bg-transparent text-yellow-400 outline-hidden border-hidden p-0 font-mono focus:ring-0 focus:border-transparent focus:outline-hidden"
                        autoFocus
                      />
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Approach;
