import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

export default function About() {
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
            About CareRipple
          </h1>
          <p className="text-lg text-dark-blue/70 max-w-2xl mx-auto leading-relaxed">
            We believe that every story deserves to be told and every dream
            deserves a chance to flourish.
          </p>
        </div>
      </section>
      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-dark-blue mb-6">Our Story</h2>
          <div className="space-y-4 text-dark-blue/70 leading-relaxed">
            <p>
              CareRipple was founded on the principle that small, focused
              contributions can create outsized impact when directed toward the
              right initiatives. We partner with grassroots organizations and
              local leaders who understand the unique needs of their
              communities.
            </p>
            <p>
              Our team works to ensure that every dollar donated is used
              effectively, with transparency and accountability at every step.
              We believe in empowering changemakers, not just writing checks.
            </p>
          </div>
        </div>
      </section>
      <section className="py-20 px-8 bg-dark-blue/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-dark-blue mb-6">
            Want to make a difference?
          </h2>
          <Link
            to="/donate"
            className="rounded-full bg-vermillion-light text-dark-blue font-medium text-base no-underline px-10 py-3 hover:shadow-md transition-shadow inline-block"
          >
            Donate now
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
