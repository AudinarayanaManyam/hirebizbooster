import { Link } from "react-router-dom";
import {
  TrendingUp,
  Users,
  BarChart2,
  Shield,
  CheckCircle,
  ArrowRight,
  Star,
  Award,
  Globe,
  Briefcase,
} from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Business Consulting",
    desc: "Strategic advice to help your business grow, scale, and thrive in competitive markets.",
    color: "bg-blue-50",
    iconColor: "text-blue-700",
  },
  {
    icon: BarChart2,
    title: "Financial Advisory",
    desc: "Expert financial planning, investment strategies, and risk management solutions.",
    color: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    icon: Users,
    title: "HR Solutions",
    desc: "Comprehensive human resource management, talent acquisition, and workforce development.",
    color: "bg-green-50",
    iconColor: "text-green-700",
  },
  {
    icon: Shield,
    title: "IT Consulting",
    desc: "Technology transformation, digital strategy, and cybersecurity solutions for modern enterprises.",
    color: "bg-purple-50",
    iconColor: "text-purple-700",
  },
];

const stats = [
  { value: "500+", label: "Clients Served", icon: Briefcase },
  { value: "15+", label: "Years Experience", icon: Award },
  { value: "98%", label: "Client Satisfaction", icon: Star },
  { value: "30+", label: "Industries Covered", icon: Globe },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "CEO, Horizon Enterprises",
    text: "Hire BizBoosters Consultancy transformed our business operations. Their strategic insights helped us achieve 40% growth within the first year.",
  },
  {
    name: "Priya Sharma",
    role: "MD, TechVision Pvt Ltd",
    text: "The financial advisory team is exceptional. They restructured our finances and helped us expand into 3 new markets seamlessly.",
  },
  {
    name: "Suresh Reddy",
    role: "Director, Astra Manufacturing",
    text: "Professional, knowledgeable, and results-driven. We highly recommend Hire BizBoosters Consultancy to any business looking to grow.",
  },
];

const whyUs = [
  "Proven track record with 500+ clients across India",
  "Customized solutions tailored to your business needs",
  "Team of certified and experienced consultants",
  "End-to-end support from planning to execution",
  "Industry-specific expertise across 30+ sectors",
  "Competitive pricing with transparent fee structures",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center ">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #0f2460 0%, #1e3a8a 50%, #1d4ed8 100%)",
          }}
        />
        {/* Pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-4">
              Welcome to Hire BizBoosters Consultancy
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Your Trusted Partner for{" "}
              <span className="text-yellow-400">Business Excellence</span>
            </h1>
            <p className="text-blue-200 text-lg leading-relaxed mb-8">
              We provide strategic consulting solutions that drive growth, efficiency,
              and long-term success for businesses across all industries.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="bg-yellow-500 hover:bg-yellow-400 text-primary-900 font-bold px-8 py-4 rounded transition-colors"
              >
                Get Free Consultation
              </Link>
              <Link to="/services" className="btn-outline">
                Our Services
              </Link>
            </div>
          </div>

          {/* Stats card */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center"
              >
                <Icon className="mx-auto mb-2 text-yellow-400" size={28} />
                <p className="text-3xl font-bold text-white mb-1">{value}</p>
                <p className="text-blue-200 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="section-subheading">What We Offer</p>
            <h2 className="section-heading">Our Core Services</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Comprehensive consulting solutions designed to address every aspect of your business challenges.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ icon: Icon, title, desc, color, iconColor }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-7 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
              >
                <div className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center mb-5`}>
                  <Icon className={iconColor} size={26} />
                </div>
                <h3 className="font-bold text-lg text-primary-800 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                <Link
                  to="/services"
                  className="text-primary-700 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About banner */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="section-subheading">About Us</p>
            <h2 className="section-heading">15+ Years of Consulting Excellence</h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              Founded in Rajahmundry, Andhra Pradesh, Hire BizBoosters Consultancy has grown into one of the region's most trusted business consulting firms. We combine deep industry knowledge with a client-first approach to deliver measurable results.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our team of 50+ certified consultants brings expertise across finance, operations, technology, and human resources — giving you a 360° consulting experience.
            </p>
            <div className="space-y-3 mb-8">
              {whyUs.slice(0, 4).map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-primary">
              Learn More About Us
            </Link>
          </div>
          <div className="relative">
            <div className="bg-primary-800 rounded-2xl p-10 text-white">
              <div className="grid grid-cols-2 gap-6 mb-8">
                {stats.map(({ value, label }) => (
                  <div key={label} className="border-l-2 border-yellow-400 pl-4">
                    <p className="text-3xl font-bold text-yellow-400">{value}</p>
                    <p className="text-blue-200 text-sm">{label}</p>
                  </div>
                ))}
              </div>
              <p className="text-blue-200 text-sm italic">
                "We believe every business deserves access to world-class consulting. Our mission is to make expert guidance accessible, actionable, and affordable."
              </p>
              <p className="text-yellow-400 font-semibold mt-3 text-sm">— Hire BizBoosters Consultancy Leadership</p>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-30" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-2">
              Why Hire BizBoosters?
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What Sets Us Apart
            </h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              We go beyond conventional consulting to deliver real, lasting impact for your business.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 bg-white/10 rounded-xl p-6 border border-white/10"
              >
                <CheckCircle className="text-yellow-400 shrink-0 mt-0.5" size={22} />
                <span className="text-blue-100">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="section-subheading">Client Stories</p>
            <h2 className="section-heading">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, text }) => (
              <div key={name} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-700 rounded-full flex items-center justify-center text-white font-bold">
                    {name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-primary-800 text-sm">{name}</p>
                    <p className="text-gray-400 text-xs">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-white text-center"
        style={{ background: "linear-gradient(135deg, #0f2460 0%, #1d4ed8 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-4">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready to Transform Your Business?
          </h2>
          <p className="text-blue-200 mb-8">
            Connect with our experts today for a free consultation and discover how Hire BizBoosters Consultancy can drive your growth.
          </p>
          <Link
            to="/contact"
            className="bg-yellow-500 hover:bg-yellow-400 text-primary-900 font-bold px-10 py-4 rounded text-lg transition-colors inline-block"
          >
            Schedule a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
