import { Building2, Wheat, Cpu, HeartPulse, GraduationCap, Truck, ShoppingBag, Landmark } from "lucide-react";
import { Link } from "react-router-dom";

const industries = [
  { icon: Building2, title: "Real Estate & Construction", desc: "Project feasibility, investment advisory, and operational consulting for builders and developers.", clients: "80+" },
  { icon: Wheat, title: "Agriculture & Agribusiness", desc: "Supply chain optimization, market access strategies, and financial planning for agri-businesses.", clients: "60+" },
  { icon: Cpu, title: "Information Technology", desc: "Digital transformation, IT strategy, and technology advisory for tech companies and startups.", clients: "70+" },
  { icon: HeartPulse, title: "Healthcare & Pharma", desc: "Regulatory compliance, hospital management, and healthcare business optimization.", clients: "45+" },
  { icon: GraduationCap, title: "Education & Training", desc: "Institutional strategy, accreditation support, and EdTech business advisory.", clients: "55+" },
  { icon: Truck, title: "Logistics & Supply Chain", desc: "End-to-end supply chain consulting, fleet management, and logistics optimization.", clients: "40+" },
  { icon: ShoppingBag, title: "Retail & E-commerce", desc: "Market expansion, digital retail strategy, and customer experience transformation.", clients: "50+" },
  { icon: Landmark, title: "Banking & Finance", desc: "Risk management, regulatory advisory, and fintech integration consulting.", clients: "35+" },
];

export default function Industries() {
  return (
    <>
      <section
        className="pt-32 pb-20 text-white"
        style={{ background: "linear-gradient(135deg, #0f2460 0%, #1e3a8a 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Sectors We Serve</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Industries We Cover
          </h1>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Deep sector expertise across 30+ industries ensures we understand your unique challenges and speak your language.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map(({ icon: Icon, title, desc, clients }) => (
              <div key={title} className="bg-white rounded-xl p-7 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary-700 transition-colors">
                  <Icon className="text-primary-700 group-hover:text-white transition-colors" size={26} />
                </div>
                <h3 className="font-bold text-primary-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                <span className="text-xs font-semibold text-yellow-700 bg-yellow-50 border border-yellow-200 px-3 py-1 rounded-full">
                  {clients} Clients Served
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-800 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Don't See Your Industry?
          </h2>
          <p className="text-blue-200 mb-8">
            We serve many more sectors. Reach out and let us show you how we can help your specific industry.
          </p>
          <Link to="/contact" className="bg-yellow-500 hover:bg-yellow-400 text-primary-900 font-bold px-8 py-4 rounded transition-colors inline-block">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
