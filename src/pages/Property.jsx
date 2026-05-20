import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Ruler, Phone } from "lucide-react";

export default function Property() {
  const [activeImage, setActiveImage] = useState(0);

  const property = {
    title: "Modern Downtown Luxury Apartment",
    city: "Toronto",
    price: "$2,400 / month",
    address: "12 King Street West, Toronto",
    beds: 2,
    baths: 1,
    sqft: "1,250 sqft",
    description:
      "A beautifully designed modern apartment located in the heart of downtown. Floor-to-ceiling windows, premium finishes, and access to luxury amenities.",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-4">

      <div className="max-w-6xl mx-auto">

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* IMAGE SECTION */}
          <div>

            {/* MAIN IMAGE */}
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl overflow-hidden h-72 sm:h-96"
            >
              <img
                src={property.images[activeImage]}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* THUMBNAILS */}
            <div className="flex gap-3 mt-4">
              {property.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-16 object-cover rounded-lg cursor-pointer border ${
                    activeImage === i ? "border-blue-600" : "border-transparent"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* INFO SECTION */}
          <div>

            <h1 className="text-2xl sm:text-4xl font-semibold">
              {property.title}
            </h1>

            <div className="flex items-center text-gray-500 mt-2">
              <MapPin className="w-4 h-4 mr-1" />
              {property.address}
            </div>

            <p className="text-blue-600 text-2xl font-semibold mt-4">
              {property.price}
            </p>

            {/* FEATURES */}
            <div className="flex flex-wrap gap-4 mt-6 text-sm text-gray-600">

              <div className="flex items-center gap-2">
                <Bed className="w-4 h-4" />
                {property.beds} Beds
              </div>

              <div className="flex items-center gap-2">
                <Bath className="w-4 h-4" />
                {property.baths} Baths
              </div>

              <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4" />
                {property.sqft}
              </div>

            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-600 mt-6 leading-relaxed">
              {property.description}
            </p>

            {/* CTA CARD */}
            <div className="mt-8 bg-white border rounded-2xl p-5">

              <h3 className="font-semibold mb-2">
                Interested in this property?
              </h3>

              <p className="text-sm text-gray-500 mb-4">
                Schedule a viewing or contact an agent today.
              </p>

              <button className="w-full bg-blue-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition">
                <Phone className="w-4 h-4" />
                Contact Agent
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}