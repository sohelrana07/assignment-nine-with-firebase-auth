import React from "react";
import Slider from "../Components/Slider";
import ErrorPage from "./ErrorPage";
import useProducts from "../Hooks/useProducts";
import LoadingSpinner from "../Components/LoadingSpinner/LoadingSpinner";
import ToyCard from "../Components/ToyCard";
import OurFeatures from "../Components/OurFeatures";

const Home = () => {
  const { products, loading } = useProducts();

  const popularProducts = products.slice(0, 6);
  const extraSection = products.slice(7, 11);

  if (loading) return <LoadingSpinner></LoadingSpinner>;

  return (
    <div>
      <Slider></Slider>
      <div className="mt-20">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-purple-600 mb-6">
            Our Popular Toys
          </h1>
          <p className="text-gray-500 mb-10 font-medium">
            Discover the most loved toys that bring joy, creativity, and fun to
            every child’s playtime.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularProducts.map((product) => (
            <ToyCard key={product.toyId} product={product}></ToyCard>
          ))}
        </div>
      </div>

      {/* Shop by Category */}
      <section className="mt-28 text-center max-w-6xl mx-auto md:px-4">
        <div>
          <h2 className="text-3xl font-bold text-purple-600 mb-6">
            Shop by Category
          </h2>
          <p className="text-gray-500 mb-10 font-medium">
            Explore our wide range of toys across different exciting categories!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {extraSection.map((product) => (
            <div
              key={product?.toyId}
              className="bg-white rounded-xl overflow-hidden border border-purple-200 shadow-sm hover:shadow-xl transition"
            >
              <img
                src={product?.pictureURL}
                alt={product?.toyName}
                className="w-full h-40 object-cover brightness-75"
              />
              <h3 className="py-3 font-semibold text-gray-700">
                {product?.toyName}
              </h3>
            </div>
          ))}
        </div>
      </section>

      <OurFeatures></OurFeatures>
    </div>
  );
};

export default Home;
