// Console.jsx
import { useState, useEffect, useRef } from "react";
import TactileButton from "../components/TactileButton";
import emailjs from "@emailjs/browser";
import { GitFork, Link, Mail } from "lucide-react";

export default function Console() {
  const [status, setStatus] = useState("IDLE"); // IDLE, EXECUTING, SUCCESS, ERROR
  const [dots, setDots] = useState("");
  const formRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const honeypot = e.target.elements.system_security_hash.value;

    if (honeypot) {
      console.warn("BOT SPAM DETECTED.");
      setStatus("SUCCESS");
      if (formRef.current) formRef.current.reset();
      setTimeout(() => setStatus("IDLE"), 5000);
      return;
    }

    setStatus("EXECUTING");

    const formData = {
      from_name: e.target.elements.name.value,
      from_email: e.target.elements.email.value,
      message: e.target.elements.message.value,
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then((response) => {
        console.log("TRANSMISSION SUCCESS", response.status, response.text);
        setStatus("SUCCESS");
        if (formRef.current) formRef.current.reset();
        setTimeout(() => setStatus("IDLE"), 5000);
      })
      .catch((err) => {
        console.error("TRANSMISSION CRASHED:", err);
        setStatus("ERROR");
        setTimeout(() => setStatus("IDLE"), 5000);
      });
  };

  return (
    <section
      id="console"
      className="w-full min-h-[70vh] px-4 md:px-24 py-24 bg-background"
    >
      {/* STANDARDIZED HEADER */}
      <div className="mb-10 border-b border-border pb-4">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-text-primary uppercase tracking-wider text-left">
          <span className="text-primary mr-2">04 //</span> MESSAGE_CONSOLE
        </h2>
      </div>

      {/* WIDER TERMINAL CONTAINER */}
      <div className="w-full max-w-5xl mx-auto bg-[#050505] border border-border-strong rounded-sm shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="bg-surface/50 flex justify-between items-center px-4 py-2 border-b border-border-strong select-none">
          <div className="flex gap-2 shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-error/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-secondary/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-success/80"></div>
          </div>
          <span className="font-mono text-[11px] md:text-xs text-text-muted uppercase tracking-widest">
            root@msg-node:~
          </span>
          <div className="w-8 md:w-12"></div>
        </div>

        {/* Terminal Body */}
        {/* ADJUSTED: Mobile layout padding scale prevents bound leakage */}
        <div className="p-5 md:px-12 md:py-6 font-mono text-xs md:text-base w-full">
          <div className="mb-4 text-text-muted text-left break-words">
            <span className="text-success">guest@mohan-system:~$</span> execute
            message --target=remote_node
            <br />
            {status === "EXECUTING" ? (
              <span className="text-secondary opacity-70 mt-1 block">
                Encrypted transmission{dots}
              </span>
            ) : status === "ERROR" ? (
              /* FIXED: Added text-pretty and break-words for bulletproof error string wrapping */
              <span className="text-error mt-1 block font-bold text-pretty break-words">
                &gt;&gt; TRANSMISSION FAILED: Buffer connection timeout.
              </span>
            ) : (
              <span className="text-text-muted/50 mt-1 block">
                Transmit payload securely{" "}
                <span className="text-secondary opacity-70">{dots}</span>
              </span>
            )}
          </div>

          {status === "SUCCESS" ? (
            /* FIXED: Standardized text scaling limits layout breakage on tight grid boundaries */
            <div className="animate-pulse flex flex-col items-center justify-center p-6 md:py-12 border border-success/30 text-success bg-surface/5 rounded-none w-full text-center">
              <span className="mb-2 text-base md:text-lg font-bold tracking-widest uppercase break-words w-full">
                [SUCCESS] TRANSMISSION_COMPLETE
              </span>
              <span className="text-xs md:text-sm text-pretty">
                Payload successfully written to inbox buffer.
              </span>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5 w-full"
            >
              {/* Name Input */}
              <div className="flex flex-col md:flex-row gap-2 md:gap-4 md:items-end w-full">
                <label
                  htmlFor="name"
                  className="text-primary w-full md:w-32 shrink-0 text-left"
                >
                  CMD:/NAME{">"}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  disabled={status === "EXECUTING"}
                  placeholder="Enter_Identifier..."
                  className="w-full flex-1 bg-transparent border-b border-border focus:border-primary outline-none text-text-primary py-1 placeholder:text-text-muted/50 transition-colors disabled:opacity-50 text-left rounded-none"
                />
              </div>

              {/* SECURE BOT HONEYPOT TRAP */}
              <div
                className="opacity-0 absolute -top-[9999px] -left-[9999px] w-0 h-0 overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="system_security_hash">
                  System Fax Routing Node
                </label>
                <input
                  type="text"
                  id="system_security_hash"
                  name="system_security_hash"
                  tabIndex="-1"
                  autoComplete="new-password"
                />
              </div>

              {/* Email Input */}
              <div className="flex flex-col md:flex-row gap-2 md:gap-4 md:items-end w-full">
                <label
                  htmlFor="email"
                  className="text-primary w-full md:w-32 shrink-0 text-left"
                >
                  CMD:/MAIL{">"}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  disabled={status === "EXECUTING"}
                  placeholder="Enter_Return_Address..."
                  className="w-full flex-1 bg-transparent border-b border-border focus:border-primary outline-none text-text-primary py-1 placeholder:text-text-muted/50 transition-colors disabled:opacity-50 text-left rounded-none"
                />
              </div>

              {/* Message Input */}
              <div className="flex flex-col gap-2 md:gap-4 w-full">
                <label htmlFor="message" className="text-primary text-left">
                  CMD:/PAYLOAD{">"}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  required
                  disabled={status === "EXECUTING"}
                  placeholder="Enter_Data_String_Here..."
                  className="w-full bg-transparent border border-border focus:border-primary outline-none text-text-primary p-3 md:p-4 placeholder:text-text-muted/50 transition-colors resize-none disabled:opacity-50 text-left rounded-none text-xs md:text-sm"
                ></textarea>
              </div>

              {/* Action Button Footer Area */}
              <div className="pt-2 flex flex-col-reverse md:flex-row items-center justify-between gap-4 w-full">
                <span className="text-[11px] md:text-xs text-text-muted text-center md:text-left">
                  System encrypted. End-to-end delivery.
                </span>
                <TactileButton
                  type="submit"
                  disabled={status === "EXECUTING"}
                  variant="primaryInverted"
                  className="w-full md:w-auto px-10 py-3 text-xs md:text-sm font-bold tracking-wider"
                >
                  {status === "EXECUTING" ? "TRANSMITTING..." : "[ TRANSMIT ]"}
                </TactileButton>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 border-t border-border w-full pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] md:text-xs text-text-muted">
        {/* System Node Info */}
        <div className="tracking-wider text-center md:text-left uppercase">
          © 2026 MSG_SYSTEM_V1.0 | ALL RIGHTS RESERVED
        </div>

        {/* External Port Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a
            href="https://github.com/Mohan-47"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors duration-200 uppercase tracking-widest flex items-center gap-2 group cursor-pointer"
          >
            <GitFork
              size={14}
              className="text-text-muted/60 group-hover:text-primary group-hover:rotate-12 transition-all duration-300 ease-out"
            />
            <span>GitHub</span>
          </a>

          <a
            href="https://linkedin.com/in/mohan-sai-goru-726073289/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors duration-200 uppercase tracking-widest flex items-center gap-2 group cursor-pointer"
          >
            <Link
              size={14}
              className="text-text-muted/60 group-hover:text-primary group-hover:rotate-12 transition-all duration-300 ease-out"
            />
            <span>LinkedIn</span>
          </a>

          <a
            href="mailto:mohansai.goru07@gmail.com"
            className="hover:text-primary transition-colors duration-200 uppercase tracking-widest flex items-center gap-2 group cursor-pointer"
          >
            <Mail
              size={14}
              className="text-text-muted/60 group-hover:text-primary group-hover:rotate-12 transition-all duration-300 ease-out"
            />
            <span>Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}
