import { CheckCircle, Award, Globe, Target, Eye } from "lucide-react";
import { Link } from "react-router-dom";

const team = [
  { name: "Dr. Venkat BizBoosters", role: "Founder & CEO", exp: "25+ Years" },
  { name: "Sravani Reddy", role: "CFO & Financial Advisor", exp: "18+ Years" },
  { name: "Kiran Prasad", role: "Head of HR Solutions", exp: "15+ Years" },
  { name: "Anitha Rao", role: "IT Consulting Lead", exp: "12+ Years" },
];

const values = [
  { icon: Target, title: "Client Focus", desc: "Every solution is tailored to your unique goals and challenges." },
  { icon: CheckCircle, title: "Integrity", desc: "Transparent, honest advice you can trust at every step." },
  { icon: Award, title: "Excellence", desc: "We pursue the highest standards in everything we deliver." },
  { icon: Globe, title: "Innovation", desc: "We bring fresh perspectives and modern methods to every engagement." },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 text-white "
        style={{ background: "linear-gradient(135deg, #0f2460 0%, #1e3a8a 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Who We Are</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            About Hire BizBoosters Consultancy
          </h1>
          <p className="text-blue-200 max-w-2xl mx-auto">
            A legacy of excellence built on trust, expertise, and an unwavering commitment to our clients' success.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="section-subheading">Our Story</p>
            <h2 className="section-heading">From Rajahmundry to All of Andhra Pradesh</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Hire BizBoosters Consultancy was founded in 2009 by Dr. Venkat BizBoosters with a clear vision: to bring world-class business consulting to small and mid-sized enterprises in Andhra Pradesh and beyond.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Starting with a small team of five consultants, we've grown to a 50+ strong team with offices in Rajahmundry, Vijayawada, and Hyderabad — serving over 500 clients across 30+ industries.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, Hire BizBoosters Consultancy is recognized as one of the leading consulting firms in Andhra Pradesh, known for its integrity, expertise, and measurable results.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { val: "2009", label: "Founded" },
              { val: "500+", label: "Clients" },
              { val: "50+", label: "Consultants" },
              { val: "3", label: "Offices" },
            ].map(({ val, label }) => (
              <div key={label} className="bg-primary-50 rounded-xl p-8 text-center border border-primary-100">
                <p className="text-4xl font-bold text-primary-700 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{val}</p>
                <p className="text-gray-500 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BigBoosters Partnership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="section-subheading">Strategic Partnership</p>
            <h2 className="section-heading">Our Association with BigBoosters</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-primary-50 to-yellow-50 rounded-2xl p-10 border border-primary-100">
              <h3 className="text-2xl font-bold text-primary-800 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                BigBoosters — Empowering Startups & MSMEs
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Hire BizBoosters Consultancy is proud to be associated with <strong>BigBoosters</strong>, a leading startup accelerator and business consulting platform dedicated to empowering entrepreneurs, startups, and Micro, Small & Medium Enterprises (MSMEs) across India.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Through this strategic partnership, we provide comprehensive consulting services including business registration, tax compliance, legal advisory, financial planning, and growth strategy — helping startups and SMEs scale with confidence.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Together with BigBoosters, we've helped <strong>200+ startups</strong> and <strong>small businesses</strong> navigate the complexities of starting and growing their enterprises, from incorporation to market expansion.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 mt-10">
              {[
                { val: "200+", label: "Startups Supported" },
                { val: "500+", label: "MSMEs Assisted" },
                { val: "100%", label: "Success Rate" },
              ].map(({ val, label }) => (
                <div key={label} className="text-center p-6 rounded-xl bg-primary-800 text-white">
                  <p className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{val}</p>
                  <p className="text-blue-200 text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div className="bg-primary-800 rounded-2xl p-10 text-white">
            <Target className="text-yellow-400 mb-4" size={40} />
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Our Mission</h3>
            <p className="text-blue-200 leading-relaxed">
              To empower businesses with strategic insights, innovative solutions, and expert guidance that drives sustainable growth and lasting competitive advantage — making excellence accessible to every enterprise.
            </p>
          </div>
          <div className="bg-yellow-50 rounded-2xl p-10 border border-yellow-200">
            <Eye className="text-yellow-600 mb-4" size={40} />
            <h3 className="text-2xl font-bold text-primary-800 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the most trusted consulting partner for businesses across South India and beyond — known for integrity, innovation, and the transformative impact we create for every client we serve.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="section-subheading">What We Stand For</p>
            <h2 className="section-heading">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Icon className="text-primary-700" size={28} />
                </div>
                <h3 className="font-bold text-lg text-primary-800 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="section-subheading">Meet the Experts</p>
            <h2 className="section-heading">Our Leadership Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, exp }) => (
              <div key={name} className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl text-white font-bold">
                  {name[0]}
                </div>
                <h3 className="font-bold text-primary-800 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h3>
                <p className="text-gray-500 text-sm mb-2">{role}</p>
                <span className="bg-yellow-50 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-full border border-yellow-200">
                  {exp} Experience
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-800 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Let's Work Together
          </h2>
          <p className="text-blue-200 mb-8">
            Ready to experience the Hire BizBoosters difference? Get in touch for a free, no-obligation consultation.
          </p>
          <Link to="/contact" className="bg-yellow-500 hover:bg-yellow-400 text-primary-900 font-bold px-8 py-4 rounded transition-colors inline-block">
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
