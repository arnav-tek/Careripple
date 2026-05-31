import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Donate() {
  const [selectedAmt, setSelectedAmt] = useState<string>("$100");
  const [customAmt, setCustomAmt] = useState<string>("500");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const getAmountNumber = () => {
    if (selectedAmt === "Other") {
      return Number(customAmt) || 0;
    }
    return Number(selectedAmt.replace("$", "")) || 0;
  };

  const amount = getAmountNumber();
  const fieldFund = (amount * 0.92).toFixed(2);
  const opsFund = (amount * 0.08).toFixed(2);

  const handleDonate = () => {
    if (amount <= 0) return;
    setStatus("loading");
    // Simulate transaction delay
    setTimeout(() => {
      setStatus("success");
    }, 2000);
  };

  const handleReset = () => {
    setStatus("idle");
    setSelectedAmt("$100");
    setCustomAmt("500");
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
            Make a Donation
          </h1>
          <p className="text-lg text-dark-blue/70 max-w-2xl mx-auto leading-relaxed">
            Your contribution goes directly to supporting the people and
            projects building a better future.
          </p>
        </div>
      </section>
      
      <section className="py-20 px-8 bg-pearl">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-[#7ed4ea]/20 flex flex-col items-center gap-6"
                style={{ backgroundColor: "#f5f3ee" }}
              >
                <div className="bg-emerald-500/10 p-6 rounded-full text-emerald-600 border border-emerald-500/20">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-3xl font-black text-dark-blue mb-2">Thank you!</h2>
                  <p className="text-dark-blue/80 text-lg font-bold">
                    Your contribution of <span className="text-vermillion-light">${amount}</span> was received.
                  </p>
                  <p className="text-dark-blue/60 max-w-md mx-auto leading-relaxed mt-2 text-sm">
                    ${fieldFund} was allocated directly to solar power, clean water, healthcare and school materials. Thank you for building a self-sustaining ripple of care!
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="rounded-full bg-dark-blue text-pearl font-bold px-10 py-4 hover:shadow-md transition-shadow cursor-pointer text-base"
                >
                  Make another contribution
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-dark-blue/5 flex flex-col gap-6"
                style={{ backgroundColor: "#f5f3ee" }}
              >
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-dark-blue mb-3">
                    Support our mission
                  </h2>
                  <p className="text-dark-blue/70 max-w-md mx-auto leading-relaxed text-sm">
                    Help us turn small actions into lasting change. Every contribution makes a compounding difference in the communities we serve.
                  </p>
                </div>

                {/* Preset selectors */}
                <div className="flex flex-wrap justify-center gap-3">
                  {["$25", "$50", "$100", "$250", "Other"].map((amt) => {
                    const active = selectedAmt === amt;
                    return (
                      <button
                        key={amt}
                        onClick={() => setSelectedAmt(amt)}
                        className={`rounded-xl border font-bold px-6 py-3.5 transition-all text-sm cursor-pointer shadow-sm ${
                          active
                            ? "bg-dark-blue text-pearl border-dark-blue scale-105"
                            : "bg-white border-dark-blue/15 text-dark-blue hover:border-dark-blue/40"
                        }`}
                      >
                        {amt}
                      </button>
                    );
                  })}
                </div>

                {/* Custom numeric option */}
                <AnimatePresence>
                  {selectedAmt === "Other" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="relative w-full max-w-[240px] mx-auto overflow-hidden"
                    >
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-lg font-bold text-dark-blue/50">$</span>
                      <input
                        type="number"
                        min="1"
                        max="100000"
                        value={customAmt}
                        onChange={(e) => setCustomAmt(Math.max(0, Number(e.target.value)).toString())}
                        className="w-full rounded-full border border-dark-blue/20 bg-white pl-10 pr-6 py-3.5 text-base font-bold text-dark-blue focus:outline-none focus:border-dark-blue transition-all"
                        placeholder="Amount"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Field efficiency details card */}
                {amount > 0 && (
                  <div className="bg-white/40 border border-white/60 rounded-2xl p-5 flex flex-col gap-2 max-w-md mx-auto w-full select-none">
                    <div className="flex justify-between items-center text-sm font-bold text-dark-blue">
                      <span>Direct Field Allocation (92%)</span>
                      <span className="text-vermillion-light">${fieldFund}</span>
                    </div>
                    <div className="w-full h-1.5 bg-dark-blue/5 rounded-full overflow-hidden">
                      <div className="h-full bg-vermillion-light rounded-full" style={{ width: "92%" }} />
                    </div>
                    <p className="text-xs font-semibold text-dark-blue/60 m-0 text-left">
                      ${opsFund} (8%) is allocated for administrative auditing and ground coordination.
                    </p>
                  </div>
                )}

                <button
                  onClick={handleDonate}
                  disabled={status === "loading" || amount <= 0}
                  className="w-full rounded-full bg-dark-blue text-pearl font-bold px-8 py-4 hover:shadow-md transition-all active:scale-95 disabled:opacity-50 cursor-pointer text-lg mt-2 flex items-center justify-center gap-3"
                >
                  {status === "loading" ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" style={{ width: "20px", height: "20px" }}>
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Processing transaction...</span>
                    </>
                  ) : (
                    <span>Donate ${amount}</span>
                  )}
                </button>
                <p className="text-xs text-dark-blue/50 m-0 select-none">
                  92% of every dollar goes directly to on-the-ground efforts.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </>
  );
}
