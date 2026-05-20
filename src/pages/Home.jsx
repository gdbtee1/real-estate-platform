import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Home as HomeIcon, Shield, TrendingUp } from "lucide-react";

export default function Home() {
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* HERO */}
      <section className="px-4 pt-24 sm:pt-28 lg:pt-32 pb-12 bg-white border-b">
        <div className="max-w-6xl mx-auto text-center">

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight"
          >
            Find Your Next Home
          </motion.h1>

          <p className="text-gray-500 mt-4 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-2 sm:px-0">
            Search thousands of modern homes, apartments, and luxury properties in one place.
          </p>

          {/* SEARCH */}
          <div className="mt-6 flex items-center bg-gray-100 rounded-xl p-3 max-w-3xl mx-auto w-full">
            <Search className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city, address, or neighborhood..."
              className="ml-3 w-full bg-transparent outline-none text-sm md:text-base min-w-0"
            />
          </div>

          {/* QUICK FILTERS */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 px-2 sm:px-0">
            {["Toronto", "New York", "Los Angeles", "Miami"].map((city) => (
              <button
                key={city}
                onClick={() => setQuery(city)}
                className="px-3 py-2 text-xs sm:text-sm bg-gray-100 hover:bg-gray-200 active:scale-95 rounded-full transition"
              >
                {city}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* TRUST / STATS BAR */}
      <section className="py-10 px-4 bg-white border-b">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          {[
            { label: "Active Listings", value: "12,000+" },
            { label: "Verified Agents", value: "1,200+" },
            { label: "Cities Covered", value: "50+" },
            { label: "Happy Clients", value: "98%" },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-xl md:text-2xl font-semibold text-blue-600">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* WHY US SECTION */}
      <section className="px-4 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-xl sm:text-3xl md:text-4xl font-semibold">
            Why Choose Us
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm sm:text-base">
            We simplify the home buying process with trusted listings, verified data, and modern search tools.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">

            {[
              {
                icon: HomeIcon,
                title: "Verified Listings",
                desc: "Every property is verified for accuracy and quality.",
              },
              {
                icon: Shield,
                title: "Safe & Trusted",
                desc: "Secure transactions and trusted real estate partners.",
              },
              {
                icon: TrendingUp,
                title: "Market Insights",
                desc: "Real-time pricing and neighborhood trends.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border rounded-2xl p-6 text-left hover:shadow-sm transition"
              >
                <item.icon className="w-6 h-6 text-blue-600" />
                <h3 className="font-semibold mt-3">{item.title}</h3>
                <p className="text-gray-500 text-sm mt-2">{item.desc}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FEATURED LOCATIONS */}
      <section className="px-4 py-12 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-lg sm:text-2xl md:text-3xl font-semibold mb-6">
            Popular Locations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

            {[
              {
                city: "Toronto",
                img: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=1400&q=80",
              },
              {
                city: "New York",
                img: "https://images.unsplash.com/photo-1546436836-07a91091f160",
              },
              {
                city: "Los Angeles",
                img: "https://images.unsplash.com/photo-1500916434205-0c77489c6cf7",
              },
              {
                city: "Miami",
                img: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
              },
            ].map((item) => (
              <motion.div
                key={item.city}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative h-44 sm:h-52 md:h-56 lg:h-60 rounded-2xl overflow-hidden cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.city}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/40" />

                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-white">
                  <p className="text-sm sm:text-base md:text-lg font-medium">
                    {item.city}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}