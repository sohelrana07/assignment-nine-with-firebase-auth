import React, { useEffect, useState } from "react";
import useProducts from "../Hooks/useProducts";
import ToyCard from "../Components/ToyCard";
import LoadingSpinner from "../Components/LoadingSpinner/LoadingSpinner";
import { Link } from "react-router";

const AllProducts = () => {
  const { products, loading } = useProducts();
  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  const searchItem = search.split(" ").join("").toLowerCase();
  // console.log(searchItem);
  const filteredProducts = searchItem
    ? products.filter((product) =>
        product.toyName.split(" ").join("").toLowerCase().includes(searchItem)
      )
    : products;

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchLoading(true);
    setSearch(value);
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      setSearchLoading(false);
    }, 300);

    return () => clearTimeout(delay);
  });

  if (loading) return <LoadingSpinner></LoadingSpinner>;

  return (
    <div className="mt-10">
      <title>ToyVerse | All Products</title>
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-purple-600">
          Our All Toys Collection
        </h1>
        <p className="text-gray-500 mt-3 font-medium">
          Explore a world of fun, creativity, and imagination with our
          handpicked toy selection.
        </p>
      </div>

      {/* search toys */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-14 mb-7">
        <h2 className="text-2xl text-purple-600 font-semibold mb-2 md:mb-0">
          ({filteredProducts.length}) Toys Found
        </h2>
        <label className="input border-[#9F62F2] shadow-sm">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            placeholder="Search"
            onChange={handleSearch}
            required
          />
        </label>
      </div>

      {searchLoading ? (
        <LoadingSpinner></LoadingSpinner>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ToyCard key={product.toyId} product={product}></ToyCard>
          ))}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[80vh] space-y-5">
          <h1 className="text-7xl text-gray-500 font-bold">OPPS!</h1>
          <h3 className="text-xl font-medium text-gray-500">No Toys Found!</h3>
          <button
            onClick={() => window.location.reload()}
            className="btn bg-primary text-white px-8"
          >
            Show All Toys
          </button>
        </div>
      )}
    </div>
  );
};

export default AllProducts;
