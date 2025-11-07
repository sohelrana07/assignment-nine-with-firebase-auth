import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import useProducts from "../Hooks/useProducts";
import LoadingSpinner from "../Components/LoadingSpinner/LoadingSpinner";
import { FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

const ToyDetails = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const [detailsData, setDetailsData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const toyDetails = products.find((p) => p.toyId === Number(id));
    setDetailsData(toyDetails);
  }, [id, products]);

  if (loading) return <LoadingSpinner />;

  const {
    toyName,
    sellerName,
    price,
    rating,
    availableQuantity,
    description,
    pictureURL,
    subCategory,
  } = detailsData || {};

  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    toast.success("Successfully submitted! Thank you.");
    setTimeout(() => {
      navigate("/all-products");
    }, 500);
  };

  return (
    <div className="max-w-3xl mx-auto py-6">
      <title>{toyName}</title>
      {/* Toy Card */}
      <div className="bg-white border border-purple-200 rounded-2xl shadow-lg p-5 mb-8 hover:shadow-2xl transition-shadow duration-300">
        <div className="flex flex-col items-center gap-6">
          <img
            src={pictureURL}
            alt={toyName}
            className="w-full h-64 object-cover rounded-xl brightness-75"
          />

          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold text-purple-600 mb-2">
                {toyName}
              </h2>
              <p className="text-gray-500 mb-2">{subCategory}</p>

              <div className="flex items-center justify-between mb-2">
                <p className="text-xl font-semibold text-gray-700">
                  Price: <span className="text-purple-600">${price}</span>
                </p>
                <div className="flex items-center text-yellow-400">
                  <FaStar className="mr-1" />
                  <span className="text-gray-700">{rating}</span>
                </div>
              </div>

              <p className="text-gray-600 mb-2">
                Available Quantity:{" "}
                <span className="text-purple-600 font-semibold">
                  {availableQuantity}
                </span>
              </p>

              <p className="text-gray-700 text-justify text-sm mb-4">
                {description}
              </p>
            </div>

            <div className="border-t border-purple-200 pt-3 text-sm text-gray-600">
              <p className="font-semibold text-gray-700">
                Seller: {sellerName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Try Now Form */}
      <div className="bg-base-100 border border-purple-200 rounded-2xl p-5 shadow-md">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Try Now....</h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="p-3 border border-purple-300 rounded-lg"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="p-3 border border-purple-300 rounded-lg"
          />

          <button
            type="submit"
            className="btn my-btn text-white py-7 rounded-lg text-lg"
          >
            Try Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default ToyDetails;
