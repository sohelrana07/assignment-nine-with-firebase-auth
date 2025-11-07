import React from "react";
import { PuffLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <PuffLoader />
    </div>
  );
};

export default LoadingSpinner;
