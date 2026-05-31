import Header from "../components/Header";
import Footer from "../components/Footer";
import StatsSection from "../components/StatsSection";

export default function Impact() {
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
            Our Impact
          </h1>
          <p className="text-lg text-dark-blue/70 max-w-2xl mx-auto leading-relaxed">
            From quiet efforts to real results &mdash; see the ripple effect of
            every donation.
          </p>
        </div>
      </section>
      <StatsSection />
      <section className="py-20 px-8 bg-dark-blue/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-dark-blue mb-6">
            Our vision
          </h2>
          <p className="text-dark-blue/70 text-lg leading-relaxed max-w-3xl mx-auto">
            We imagine a future where kindness leads and progress follows. Our
            work is grounded in the belief that small actions can spark lasting
            change. As the world evolves, we stay committed to uplifting efforts
            that empower and connect.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
