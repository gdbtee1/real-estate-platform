import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Building2,
  Headphones,
  Briefcase,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-4">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h1 className="text-3xl sm:text-5xl font-semibold">
            Contact Our Team
          </h1>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Connect with the right department for faster responses. Our team is structured
            to help buyers, sellers, and partners efficiently.
          </p>
        </motion.div>

        {/* DIVISION CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">

          {[
            {
              icon: Building2,
              title: "Sales Division",
              desc: "Buy, sell, and investment property inquiries.",
            },
            {
              icon: Headphones,
              title: "Support Center",
              desc: "Help with listings, accounts, and platform issues.",
            },
            {
              icon: Briefcase,
              title: "Partnerships",
              desc: "Broker partnerships and business collaborations.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white border rounded-2xl p-5 hover:shadow-sm transition"
            >
              <item.icon className="w-6 h-6 text-blue-600" />

              <h3 className="font-semibold mt-3 text-base sm:text-lg">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT INFO */}
          <div>

            <h2 className="text-xl sm:text-2xl font-semibold mb-4">
              Get in Touch
            </h2>

            <p className="text-gray-600 text-sm sm:text-base mb-6">
              Reach our office directly or send a message. We typically respond within 24 hours.
            </p>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <p className="text-gray-700 text-sm sm:text-base">
                  313-450-7265
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <p className="text-gray-700 text-sm sm:text-base">
                  hello@techuvo.dev
                </p>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <p className="text-gray-700 text-sm sm:text-base">
                  Downtown Real Estate Office
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="bg-white border rounded-2xl p-5 sm:p-6">

            <h2 className="text-lg sm:text-xl font-semibold mb-4">
              Request Information
            </h2>

            <div className="space-y-4">

              <input
                placeholder="Full Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full border rounded-xl px-4 py-3 text-sm sm:text-base outline-none focus:border-blue-600"
              />

              <input
                placeholder="Email Address"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full border rounded-xl px-4 py-3 text-sm sm:text-base outline-none focus:border-blue-600"
              />

              <textarea
                placeholder="What are you looking for?"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="w-full border rounded-xl px-4 py-3 h-28 sm:h-32 text-sm sm:text-base outline-none focus:border-blue-600"
              />

              <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 active:scale-95 transition text-sm sm:text-base">
                Send Message
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}