import React from "react";

const OurFeatures = () => {
  return (
    <div className="mx-auto mt-28 mb-14 text-center">
      <div>
        <h2 className="text-3xl font-bold text-purple-600 mb-6">
          Why Choose ToyVerse?
        </h2>
        <p className="text-gray-500 mb-10 font-medium">
          We make playtime more creative, fun, and worry-free.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* card-1 */}
        <div className="px-6 py-12 bg-white rounded-xl border border-purple-200 shadow-md hover:scale-105 transition ease-in-out">
          <h3 className="text-xl font-bold text-purple-600 mb-2">
            🧸 Premium Quality
          </h3>
          <p className="text-gray-500">
            Safe, durable, and made for endless fun and learning.
          </p>
        </div>

        {/* card-2 */}
        <div className="px-6 py-12 bg-white rounded-xl border border-purple-200 shadow-md hover:scale-105 transition ease-in-out">
          <h3 className="text-xl font-bold text-purple-600 mb-2">
            🚚 Fast Delivery
          </h3>
          <p className="text-gray-500">
            Get your favorite toys delivered quickly to your doorstep.
          </p>
        </div>

        {/* card-3 */}
        <div className="px-6 py-12 bg-white rounded-xl border border-purple-200 shadow-md hover:scale-105 transition ease-in-out">
          <h3 className="text-xl font-bold text-purple-600 mb-2">
            💬 Great Support
          </h3>
          <p className="text-gray-500">
            Our friendly team is always ready to help you with your queries.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurFeatures;
