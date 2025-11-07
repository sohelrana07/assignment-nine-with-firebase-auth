import React, { useContext } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import { toast } from "react-toastify";
import { Link, useLocation } from "react-router";

const PasswordReset = () => {
  const { userPasswordReset, setLoading } = useContext(AuthContext);
  const location = useLocation();

  const emailFromLogin = location.state?.email || "";

  const handlePasswordReset = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const terms = e.target.terms.checked;

    if (!email) {
      toast.error("Please provide your email address!");
      return;
    }

    if (!terms) {
      toast.error("⚠️ Accept out Terms and Conditions!");
      return;
    }

    userPasswordReset(email)
      .then(() => {
        e.target.reset();
        toast.success("Check your email address and reset Password!");
        setTimeout(() => {
          setLoading(false);
          window.location.href = "https://mail.google.com";
        }, 1500);
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error(errorMessage);
      });
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <title>ToyVerse | Password Reset Form</title>
        <h1 className="text-xl font-semibold text-center text-gray-700 mb-2 ">
          Reset your password
        </h1>
        <form onSubmit={handlePasswordReset}>
          <fieldset className="fieldset">
            {/* email field */}
            <label className="label">Email address</label>
            <input
              type="email"
              defaultValue={emailFromLogin}
              name="email"
              className="input"
              placeholder="Enter your email"
              required
            />
            <label className="label">
              <input type="checkbox" name="terms" className="checkbox" />
              Accept Terms and Conditions
            </label>
            <button type="submit" className="btn my-btn mt-4">
              Reset Password
            </button>
          </fieldset>
        </form>

        <p className="text-center text-gray-700 font-semibold">
          Don’t Change Password?{" "}
          <Link
            className="text-red-500 hover:underline cursor-pointer"
            to="/auth/login"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default PasswordReset;
