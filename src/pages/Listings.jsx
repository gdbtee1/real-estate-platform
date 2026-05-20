import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    city: "Toronto",
    price: "$2,400/mo",
    beds: 2,
    baths: 1,
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 2,
    title: "Luxury High-Rise Condo",
    city: "New York",
    price: "$5,200/mo",
    beds: 3,
    baths: 2,
    img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 3,
    title: "Beachfront Villa",
    city: "Miami",
    price: "$8,500/mo",
    beds: 4,
    baths: 3,
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 4,
    title: "Modern Suburban Home",
    city: "Los Angeles",
    price: "$3,800/mo",
    beds: 3,
    baths: 2,
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1400&q=80",
  },

  // 🔥 EXTRA LISTINGS FOR REAL ESTATE PLATFORM FEEL
  {
    id: 5,
    title: "Luxury Penthouse Suite",
    city: "Toronto",
    price: "$6,200/mo",
    beds: 3,
    baths: 3,
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 6,
    title: "Minimalist City Loft",
    city: "New York",
    price: "$4,100/mo",
    beds: 2,
    baths: 2,
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 7,
    title: "Oceanview Modern Estate",
    city: "Miami",
    price: "$9,800/mo",
    beds: 5,
    baths: 4,
    img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 8,
    title: "Contemporary Family Home",
    city: "Los Angeles",
    price: "$3,200/mo",
    beds: 4,
    baths: 3,
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function Listings() {
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("All");

  const filtered = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.city.toLowerCase().includes(search.toLowerCase());

    const matchesCity = cityFilter === "All" || p.city === cityFilter;

    return matchesSearch && matchesCity;
  });

  const cities = ["All", "Toronto", "New York", "Miami", "Los Angeles"];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-4 pb-12">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            Explore Listings
          </h1>

          {/* SEARCH */}
          <div className="flex items-center bg-white border rounded-xl px-3 py-2 w-full md:w-96">
            <Search className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search homes, cities..."
              className="ml-2 w-full outline-none text-sm"
            />
          </div>

        </div>

        {/* FILTERS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4">
          <SlidersHorizontal className="w-4 h-4 text-gray-500 flex-shrink-0" />

          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setCityFilter(city)}
              className={`px-4 py-1 rounded-full text-sm whitespace-nowrap transition active:scale-95 ${
                cityFilter === city
                  ? "bg-blue-600 text-white"
                  : "bg-white border hover:bg-gray-100"
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">

          {filtered.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border"
            >

              {/* IMAGE */}
              <div className="h-48 sm:h-52 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4">

                <h3 className="text-base sm:text-lg font-medium">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.city}
                </p>

                <div className="flex justify-between items-center mt-3">
                  <p className="text-blue-600 font-semibold text-sm sm:text-base">
                    {item.price}
                  </p>

                  <p className="text-xs text-gray-500">
                    {item.beds} bd • {item.baths} ba
                  </p>
                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </div>
  );
}