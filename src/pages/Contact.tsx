import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", service: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 text-white"
        style={{ background: "linear-gradient(135deg, #0f2460 0%, #1e3a8a 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Reach Out</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact Us
          </h1>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Have a question or ready to get started? We'd love to hear from you. Our team typically responds within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10">
          {/* Info */}
          <div className="space-y-6">
            <div>
              <p className="section-subheading">Get In Touch</p>
              <h2 className="text-2xl font-bold text-primary-800 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                We're Here to Help
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Whether you need strategic advice, have a specific challenge, or simply want to explore how we can support your growth — we're ready to listen.
              </p>
            </div>

            {[
              { icon: MapPin, label: "Address", value: "Plot No. 12, MG Road, Rajahmundry, Andhra Pradesh 533101" },
              { icon: Phone, label: "Phone", value: "+91 98765 43210" },
              { icon: Mail, label: "Email", value: "info@hirebizboostersconsultancy.com" },
              { icon: Clock, label: "Hours", value: "Mon–Sat: 9:00 AM – 6:00 PM" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-primary-700 rounded-lg flex items-center justify-center shrink-0">
                  <Icon className="text-white" size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</p>
                  <p className="text-gray-700 text-sm mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-10">
            {submitted ? (
              <div className="text-center py-16">
                <CheckCircle className="text-green-500 mx-auto mb-5" size={56} />
                <h3 className="text-2xl font-bold text-primary-800 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Message Sent!
                </h3>
                <p className="text-gray-500">
                  Thank you for reaching out. Our team will contact you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-primary-700 font-semibold text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-primary-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Send Us a Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Service Required</label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition bg-white"
                      >
                        <option value="">Select a service</option>
                        <option>Business Consulting</option>
                        <option>Financial Advisory</option>
                        <option>HR Solutions</option>
                        <option>IT Consulting</option>
                        <option>Legal & Compliance</option>
                        <option>Strategy Planning</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your business and how we can help..."
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary-700 hover:bg-primary-800 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send size={18} /> Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-primary-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="rounded-2xl overflow-hidden h-64 bg-primary-100 flex items-center justify-center border border-primary-200">
            <div className="text-center text-primary-600">
              <MapPin size={40} className="mx-auto mb-3 text-primary-400" />
              <p className="font-semibold">Rajahmundry, Andhra Pradesh</p>
              <p className="text-sm text-primary-400">Google Maps integration ready</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
