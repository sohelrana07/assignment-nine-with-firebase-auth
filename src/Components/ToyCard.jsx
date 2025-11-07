import React from "react";
import { Link } from "react-router";
import { FaStar, FaArrowRight } from "react-icons/fa";

const ToyCard = ({ product }) => {
  const { toyId, pictureURL, toyName, rating, availableQuantity, price } =
    product;

  return (
    <div className="card border border-purple-200 bg-base-100 shadow-lg rounded-xl hover:shadow-2xl transition-shadow duration-300">
      {/* Image */}
      <figure className="rounded-t-lg overflow-hidden">
        <img
          title={toyName}
          src={pictureURL}
          alt={toyName}
          className="w-full h-52 md:h-64 object-cover hover:scale-105 transition-transform duration-300 brightness-75"
        />
      </figure>

      {/* Card Body */}
      <div className="card-body">
        <h2 className="text-lg md:text-xl font-bold text-purple-600">
          {toyName}
        </h2>

        <p className="text-gray-700 font-semibold mt-1">
          Price: <span className="text-purple-500">${price}</span>
        </p>

        {/* Rating Stars */}
        <div className="flex items-center my-1">
          {Array.from({ length: Math.floor(rating) }).map((_, i) => (
            <FaStar key={i} className="text-yellow-400 mr-1" />
          ))}
          <span className="text-gray-500 font-medium ml-1">{rating}</span>
        </div>

        <p className="text-gray-600 font-medium">
          Available: {availableQuantity}
        </p>

        {/* button */}
        <div className="flex justify-end mt-4">
          <Link
            to={`/toyDetails/${toyId}`}
            className="btn btn-sm btn-primary flex items-center gap-2"
          >
            View More <FaArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ToyCard;
