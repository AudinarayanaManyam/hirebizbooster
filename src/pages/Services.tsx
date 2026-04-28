import { TrendingUp, BarChart2, Users, Shield, Scale, Cpu, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    id: "business",
    icon: TrendingUp,
    title: "Business Consulting",
    subtitle: "Strategy & Growth",
    desc: "We work closely with business leaders to define strategy, improve operations, and create a roadmap for sustainable growth. Our consultants bring deep expertise across industries.",
    features: [
      "Market entry & expansion strategy",
      "Operations process improvement",
      "Business restructuring & turnaround",
      "Competitive analysis & positioning",
      "Mergers & acquisitions advisory",
    ],
    color: "bg-blue-700",
  },
  {
    id: "financial",
    icon: BarChart2,
    title: "Financial Advisory",
    subtitle: "Finance & Risk",
    desc: "Navigate complex financial landscapes with confidence. Our financial advisors provide expert guidance on investment, risk management, tax optimization, and capital structuring.",
    features: [
      "Financial planning & analysis",
      "Investment strategy & portfolio management",
      "Risk assessment & mitigation",
      "Tax planning & optimization",
      "Working capital management",
    ],
    color: "bg-yellow-600",
  },
  {
    id: "hr",
    icon: Users,
    title: "HR Solutions",
    subtitle: "People & Culture",
    desc: "Your people are your most valuable asset. We help you attract, retain, and develop top talent while building a high-performance culture that drives results.",
    features: [
      "Talent acquisition & executive search",
      "Performance management systems",
      "Learning & development programs",
      "HR policy & compliance",
      "Employee engagement strategies",
    ],
    color: "bg-green-700",
  },
  {
    id: "it",
    icon: Shield,
    title: "IT Consulting",
    subtitle: "Technology & Digital",
    desc: "Transform your business with the right technology. We provide comprehensive IT consulting to modernize your operations, secure your data, and accelerate digital transformation.",
    features: [
      "Digital transformation strategy",
      "ERP implementation & support",
      "Cybersecurity assessment & solutions",
      "Cloud migration & management",
      "IT infrastructure optimization",
    ],
    color: "bg-purple-700",
  },
  {
    id: "legal",
    icon: Scale,
    title: "Legal & Compliance",
    subtitle: "Governance & Law",
    desc: "Stay ahead of regulatory requirements and protect your business. Our compliance experts help you navigate legal frameworks with confidence.",
    features: [
      "Regulatory compliance advisory",
      "Corporate governance framework",
      "Contract review & management",
      "Intellectual property protection",
      "Dispute resolution support",
    ],
    color: "bg-red-700",
  },
  {
    id: "strategy",
    icon: Cpu,
    title: "Strategy Planning",
    subtitle: "Vision & Execution",
    desc: "Turn your vision into reality with a clear, actionable strategy. We facilitate strategic planning workshops and help you build detailed roadmaps for execution.",
    features: [
      "Corporate & business unit strategy",
      "OKR & KPI framework design",
      "Strategic roadmap development",
      "Innovation & growth frameworks",
      "Board & leadership advisory",
    ],
    color: "bg-indigo-700",
  },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 text-white"
        style={{ background: "linear-gradient(135deg, #0f2460 0%, #1e3a8a 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">What We Do</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Services
          </h1>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Comprehensive consulting solutions designed to solve your most complex business challenges and unlock new opportunities for growth.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          {services.map(({ id, icon: Icon, title, subtitle, desc, features, color }, i) => (
            <div
              key={id}
              id={id}
              className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden grid md:grid-cols-5 ${
                i % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={`${color} text-white md:col-span-2 p-10 flex flex-col justify-center`}>
                <Icon size={40} className="mb-4 opacity-90" />
                <p className="text-white/70 text-sm uppercase tracking-widest mb-2">{subtitle}</p>
                <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
              </div>
              <div className="md:col-span-3 p-10">
                <p className="text-gray-600 leading-relaxed mb-6">{desc}</p>
                <ul className="space-y-3 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-700">
                      <CheckCircle className="text-green-500 shrink-0" size={16} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-primary-700 font-semibold hover:gap-3 transition-all"
                >
                  Request This Service <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-800 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Not Sure Which Service You Need?
          </h2>
          <p className="text-blue-200 mb-8">
            Schedule a free discovery call and our experts will recommend the right solution for your business.
          </p>
          <Link to="/contact" className="bg-yellow-500 hover:bg-yellow-400 text-primary-900 font-bold px-8 py-4 rounded transition-colors inline-block">
            Talk to an Expert
          </Link>
        </div>
      </section>
    </>
  );
}
