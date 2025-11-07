import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Header/Navbar";
import { ToastContainer } from "react-toastify";

const AuthLayout = () => {
  return (
    <div>
      <header>
        <Navbar></Navbar>
      </header>
      <main className="flex justify-center items-center max-w-full px-10 py-20 min-h-screen">
        <Outlet></Outlet>
      </main>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default AuthLayout;
