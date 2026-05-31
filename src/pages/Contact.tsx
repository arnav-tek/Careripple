import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    // Simulate contact submission
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <>
      <Header />
      <section
        className="relative flex items-center justify-center px-8"
        style={{
          height: "calc(70vh - 4.5rem)",
          marginTop: "4.5rem",
          backgroundImage: "linear-gradient(140deg, #dfc7dd, #8ba7cf)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black text-dark-blue mb-6">
            Get in touch
          </h1>
          <p className="text-lg text-dark-blue/70 max-w-2xl mx-auto leading-relaxed">
            We would love to hear from you. Reach out to learn more, partner
            with us, or share your ideas.
          </p>
        </div>
      </section>
      <section className="py-20 px-8 bg-pearl">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="rounded-[2rem] p-10 text-center shadow-lg border border-[#7ed4ea]/20 flex flex-col items-center gap-6"
                style={{ backgroundColor: "#f5f3ee" }}
              >
                <div className="bg-emerald-500/10 p-5 rounded-full text-emerald-600 border border-emerald-500/20">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-dark-blue mb-2">Message Sent!</h2>
                  <p className="text-dark-blue/70 max-w-md mx-auto leading-relaxed">
                    Thank you for contacting CareRipple. One of our field team members or community advocates will get back to you shortly.
                  </p>
                </div>
                <button
                  onClick={() => setStatus("idle")}
                  className="rounded-full bg-dark-blue text-pearl font-bold px-8 py-3.5 hover:shadow-md transition-shadow cursor-pointer"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                className="space-y-6"
                layout
              >
                <div>
                  <label className="block text-sm font-semibold text-dark-blue mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border border-dark-blue/20 px-4 py-3 text-sm text-dark-blue placeholder-dark-blue/40 focus:outline-none focus:ring-2 focus:ring-dark-blue/30 transition-all"
                    placeholder="Your name"
                    style={{ backgroundColor: "#fcfbfa" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark-blue mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg border border-dark-blue/20 px-4 py-3 text-sm text-dark-blue placeholder-dark-blue/40 focus:outline-none focus:ring-2 focus:ring-dark-blue/30 transition-all"
                    placeholder="you@example.com"
                    style={{ backgroundColor: "#fcfbfa" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark-blue mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-lg border border-dark-blue/20 px-4 py-3 text-sm text-dark-blue placeholder-dark-blue/40 focus:outline-none focus:ring-2 focus:ring-dark-blue/30 resize-y transition-all"
                    placeholder="Tell us how you would like to get involved..."
                    style={{ backgroundColor: "#fcfbfa" }}
                  />
                </div>
                
                {status === "error" && (
                  <div className="text-sm font-semibold text-red-600">
                    Oops! Please fill in all fields correctly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full rounded-full bg-dark-blue text-pearl font-semibold px-8 py-3.5 hover:shadow-md transition-shadow active:scale-95 disabled:opacity-50 cursor-pointer text-base"
                >
                  {status === "loading" ? "Sending message..." : "Send message"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
      <Footer />
    </>
  );
}
