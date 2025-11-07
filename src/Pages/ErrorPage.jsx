import React from "react";
import { AiOutlineHome } from "react-icons/ai";

import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen space-y-7">
      <h1 className="text-9xl text-gray-500 font-bold">404</h1>
      <h3 className="text-xl font-medium text-gray-700">
        Sorry, we couldn't find this page.
      </h3>
      <Link to="/" className="btn bg-primary text-white px-8">
        <AiOutlineHome size={21} /> <span className="mt-1">Back to home</span>
      </Link>
    </div>
  );
};

export default ErrorPage;
