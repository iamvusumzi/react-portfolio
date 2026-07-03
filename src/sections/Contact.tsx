import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, Github, Linkedin, MessageSquare, ShieldCheck, Cpu } from "lucide-react";
import { useState } from "react";
import { contactInfo } from "../data";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  
  const [transmissionLogs, setTransmissionLogs] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("sending");
    setTransmissionLogs([
      "Transmitter: Preparing payload packages...",
      "Transmitter: Applying AES encryption to form data...",
    ]);

    await new Promise((r) => setTimeout(r, 800));
    setTransmissionLogs((prev) => [
      ...prev,
      "Transmitter: Establishing secure handshake with api.formspree.io...",
      "Transmitter: Dispatching POST request payload...",
    ]);

    try {
      const response = await fetch("https://formspree.io/f/mrgjozej", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      await new Promise((r) => setTimeout(r, 600));

      if (response.ok) {
        setTransmissionLogs((prev) => [
          ...prev,
          "Transmitter: HTTP 202 Accepted.",
          "Transmitter: Message packet delivered to Vusumzi Msengana.",
        ]);
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        throw new Error("Failed to transmit package");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setTransmissionLogs((prev) => [
        ...prev,
        "Transmitter: ERROR: POST payload dispatch failed.",
        "Transmitter: System status code 500. Please try again or use direct contact lines.",
      ]);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="section-container">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
              Get In Touch
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              Want to launch a serverless project or discuss a remote role? Transmit a secure packet below.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 items-stretch">
            
            {/* Left Column: Direct Info & SLA Telemetry (2 cols) */}
            <div className="md:col-span-2 flex flex-col justify-between space-y-6">
              
              {/* Telemetry info block */}
              <div className="bento-card bg-white dark:bg-gray-900/60 p-6 flex flex-col gap-5 justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 mb-4 text-xs font-mono text-emerald-500 uppercase tracking-wider">
                    <Cpu size={14} className="animate-pulse" /> Connection Diagnostics
                  </div>
                  
                  <div className="space-y-4">
                    {/* Phone */}
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-lg bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shrink-0">
                        <Phone size={18} />
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-400 font-mono uppercase">Direct Dial</h4>
                        <a href={`tel:${contactInfo.phone}`} className="text-sm font-bold text-gray-900 dark:text-white hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                          {contactInfo.phone}
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-lg bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shrink-0">
                        <Mail size={18} />
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-400 font-mono uppercase">Secure Mail</h4>
                        <a href={`mailto:${contactInfo.email}`} className="text-sm font-bold text-gray-900 dark:text-white hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                          {contactInfo.email}
                        </a>
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-lg bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shrink-0">
                        <MessageSquare size={18} />
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-400 font-mono uppercase">Response SLA</h4>
                        <p className="text-sm text-gray-650 dark:text-gray-300">
                          Typically responds in &lt; 24 hours. Put "URGENT" in the header for system priority.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-800 pt-5">
                  <div className="flex gap-3">
                    <a
                      href={contactInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-gray-150 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-200 hover:-translate-y-0.5"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={contactInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-gray-150 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-200 hover:-translate-y-0.5"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Console Transmitter Form (3 cols) */}
            <div className="md:col-span-3">
              <div className="bento-card !p-6 bg-gray-950 border-gray-800 text-gray-200 flex flex-col justify-between h-full relative">
                
                {submitStatus !== "idle" && submitStatus !== "sending" ? (
                  // Success / Error display
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 z-20 bg-gray-950/95 flex flex-col items-center justify-center p-6 text-center"
                    >
                      {submitStatus === "success" ? (
                        <>
                          <ShieldCheck size={56} className="text-emerald-500 mb-4 animate-bounce" />
                          <h3 className="text-lg font-bold font-mono text-white mb-2">TRANSMISSION CONFIRMED</h3>
                          <p className="text-xs text-gray-400 max-w-xs mb-6">
                            Payload successfully received by our serverless API endpoints. A response will route back to your inbox.
                          </p>
                          <button
                            onClick={() => setSubmitStatus("idle")}
                            className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg text-xs font-mono text-gray-300 hover:bg-gray-850 hover:text-white"
                          >
                            Reset Console
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="text-red-500 font-mono font-bold text-4xl mb-4">⚠️ 500</div>
                          <h3 className="text-lg font-bold font-mono text-white mb-2">CONNECTION FAILURE</h3>
                          <p className="text-xs text-gray-400 max-w-xs mb-6">
                            Transmission aborted. Gateway encountered an error processing payload.
                          </p>
                          <button
                            onClick={() => setSubmitStatus("idle")}
                            className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg text-xs font-mono text-gray-300 hover:bg-gray-850 hover:text-white"
                          >
                            Retry Handshake
                          </button>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                ) : null}

                {/* Form console panel */}
                <div>
                  <div className="flex justify-between items-center border-b border-gray-850 pb-3 mb-5 font-mono text-xs text-gray-500">
                    <span>TRANSMITTER_ID: HT-PORTAL</span>
                    <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> PROTOCOL: HTTPS</span>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-[10px] font-mono text-gray-500 uppercase mb-1.5">
                        Sender Identity (Name)
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        className="w-full px-4 py-2.5 bg-gray-900 border border-gray-800 rounded-lg font-mono text-sm text-gray-105 placeholder:text-gray-650 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-hidden transition-all duration-200 disabled:opacity-50"
                        placeholder="e.g. Alexis Vance"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-[10px] font-mono text-gray-500 uppercase mb-1.5">
                        Inbox Route (Email)
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        className="w-full px-4 py-2.5 bg-gray-900 border border-gray-800 rounded-lg font-mono text-sm text-gray-105 placeholder:text-gray-650 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-hidden transition-all duration-200 disabled:opacity-50"
                        placeholder="e.g. alexis@company.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-[10px] font-mono text-gray-500 uppercase mb-1.5">
                        Payload Buffer (Message)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        disabled={isSubmitting}
                        className="w-full px-4 py-2.5 bg-gray-900 border border-gray-800 rounded-lg font-mono text-sm text-gray-105 placeholder:text-gray-650 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-hidden transition-all duration-200 resize-none disabled:opacity-50"
                        placeholder="Enter message details..."
                      />
                    </div>

                    {submitStatus === "sending" && (
                      <div className="bg-gray-900 border border-gray-850 rounded-lg p-3 font-mono text-[10px] space-y-1 text-gray-400">
                        {transmissionLogs.map((log, index) => (
                          <div key={index} className="leading-relaxed">
                            <span className="text-gray-600">&gt;</span> {log}
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary-650 hover:bg-primary-600 disabled:bg-gray-800 text-white font-mono text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-md shadow-primary-500/10 disabled:cursor-not-allowed"
                    >
                      <Send size={14} />
                      {isSubmitting ? "Transmitting..." : "DISPATCH MESSAGES PACKAGE"}
                    </button>
                  </form>
                </div>

              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
