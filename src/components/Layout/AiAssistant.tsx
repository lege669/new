import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, X, Send, Sparkles, User, Lightbulb } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am Legese's Portfolio AI Assistant, trained on his Electrical & Computer Engineering credentials, hardware smart nodes, and software projects. How can I assist you with Legese's profile today?",
    },
  ]);
  const [inputMsg, setInputMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Open helper on custom window event
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-portfolio-ai", handleOpen);
    return () => window.removeEventListener("open-portfolio-ai", handleOpen);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || isLoading) return;

    const userText = inputMsg.trim();
    setInputMsg("");
    
    // Add user message to state
    const updatedMessages = [...messages, { role: "user", content: userText } as Message];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) {
        throw new Error("Failed to contact AI copilot");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.response }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered a brief network glitch. Please try again! Legese's background is in Electrical and Computer Engineering and he is ready to help you with full-stack development and hardware IoT integration.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadPresettedQuery = (text: string) => {
    setInputMsg(text);
  };

  return (
    <div className="fixed bottom-8 left-8 z-[100] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 50, x: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50, x: -20 }}
            className="w-[360px] sm:w-[400px] h-[550px] bg-slate-905 bg-slate-900 border border-slate-800 dark:border-slate-800/80 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden backdrop-blur-xl mb-4"
          >
            {/* Header section with Cosmic styling */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 flex items-center justify-center text-emerald-400">
                    <Bot size={20} />
                  </div>
                  <span className="absolute bottom-[-1px] right-[-1px] w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950 " />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5 leading-none">
                    Legese's Portfolio AI
                    <Sparkles size={12} className="text-emerald-400 animate-pulse" />
                  </h3>
                  <span className="text-[10px] text-slate-400 font-medium">B.Sc. Electrical & Computer Eng. Assistant</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                title="Minimize chat panel"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Pane */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      msg.role === "user"
                        ? "bg-slate-800 border-slate-700 text-slate-300"
                        : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    }`}
                  >
                    {msg.role === "user" ? <User size={13} /> : <Bot size={13} />}
                  </div>
                  <div className="space-y-1 text-left">
                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed font-semibold ${
                        msg.role === "user"
                          ? "bg-emerald-500 text-slate-950 rounded-tr-none font-bold"
                          : "bg-slate-800/80 dark:bg-slate-900/60 text-slate-200 border border-slate-800 rounded-tl-none font-medium"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3 max-w-[85%] mr-auto">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Bot size={13} />
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-800/80 text-slate-400 border border-slate-800 rounded-tl-none text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Presets section */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-2 text-left">Suggested Inquiries</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => loadPresettedQuery("What IoT projects have you built?")}
                    className="p-2 border border-slate-800 bg-slate-950 hover:bg-slate-800 rounded-xl text-[11px] text-slate-300 font-semibold text-left flex items-start gap-1 w-full"
                  >
                    <Lightbulb size={12} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>IoT Engineering Projects</span>
                  </button>
                  <button
                    onClick={() => loadPresettedQuery("What are major skills configurations as an Electrical Engineer?")}
                    className="p-2 border border-slate-800 bg-slate-950 hover:bg-slate-800 rounded-xl text-[11px] text-slate-300 font-semibold text-left flex items-start gap-1 w-full"
                  >
                    <Lightbulb size={12} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>Engineering Core Skills</span>
                  </button>
                </div>
              </div>
            )}

            {/* Footer input form */}
            <form onSubmit={handleSubmit} className="p-3 bg-slate-950 border-t border-slate-800/80 flex items-center gap-2">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Ask about IoT Hardware, Web development, etc..."
                className="flex-1 bg-slate-900 border border-slate-800 focus:border-emerald-500/50 rounded-xl text-xs px-3.5 py-2.5 outline-none text-white placeholder-slate-500 font-semibold"
              />
              <button
                type="submit"
                disabled={!inputMsg.trim() || isLoading}
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                  inputMsg.trim() && !isLoading
                    ? "bg-emerald-500 text-slate-950 hover:scale-[1.05]"
                    : "bg-slate-800 text-slate-600 cursor-not-allowed"
                }`}
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sparkly Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 bg-slate-950 text-white border border-emerald-500/40 rounded-full shadow-2xl flex items-center justify-center hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all overflow-hidden group"
        title="Chat with Legese's Portfolio AI"
      >
        <span className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 group-hover:opacity-100 transition-opacity" />
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={22} className="text-emerald-400" />
            </motion.div>
          ) : (
            <motion.div
              key="sparkle-icon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="flex items-center justify-center"
            >
              <Bot size={22} className="text-emerald-400 group-hover:rotate-12 transition-transform" />
              <Sparkles size={10} className="text-emerald-300 absolute top-3.5 right-3.5 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};
