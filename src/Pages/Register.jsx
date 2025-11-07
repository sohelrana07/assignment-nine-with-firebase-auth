import React, { useContext, useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Contexts/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    loginWithGoogle,
    createUser,
    setUser,
    updateUserProfile,
    setLoading,
  } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const form = e.target;
    const displayName = form.name.value;
    const email = form.email.value;
    const photoURL = form.photo.value;
    const password = form.password.value;
    const terms = form.terms.checked;

    if (
      password.length < 6 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password)
    ) {
      toast.error(
        "Password must be at least 6 characters or longer and one uppercase & one lowercase letters"
      );
      return;
    }

    if (!terms) {
      toast.error("⚠️ Accept out Terms and Conditions!");
      return;
    }

    // Password Authentication
    createUser(email, password)
      .then((result) => {
        const user = result.user;

        // update Profile
        const profile = {
          displayName,
          photoURL,
        };
        updateUserProfile(profile)
          .then(() => {
            setUser({ ...user, displayName, photoURL });
            toast.success("Register successful");
            setTimeout(() => {
              setLoading(false);
              navigate("/");
            }, 500);
          })
          .catch((error) => {
            toast.error("Profile update failed: " + error.message);
          });
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error("Registration failed: " + errorMessage);
      });
  };

  // Sign in with google
  const handleSignInWithGoogle = () => {
    loginWithGoogle()
      .then((result) => {
        const user = result.user;
        setUser(user);
        toast.success("Login successful");
        setTimeout(() => {
          setLoading(false);
          navigate("/");
        }, 500);
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error("Login failed: " + errorMessage);
      });
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <title>ToyVerse | Registration Form</title>
        <h1 className="text-xl font-semibold text-center text-gray-700 mb-2 ">
          Register your account
        </h1>
        <form onSubmit={handleRegister}>
          <fieldset className="fieldset">
            {/* name field */}
            <label className="label">Your Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Enter your name"
              required
            />

            {/* email field */}
            <label className="label">Email address</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Enter your email address"
              required
            />

            {/* photo URL field */}
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photo"
              className="input"
              placeholder="Photo URL"
              required
            />

            {/* password field */}
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input"
                placeholder="Enter your password"
                required
              />
              <span
                onClick={handleTogglePassword}
                className="cursor-pointer absolute top-[50%] translate-y-[-50%] right-8 z-50"
              >
                {showPassword ? <IoEye size={20} /> : <IoEyeOff size={20} />}
              </span>
            </div>
            <label className="label">
              <input type="checkbox" name="terms" className="checkbox" />
              Accept Terms and Conditions
            </label>
            <button type="submit" className="btn my-btn mt-4">
              Register
            </button>

            {/* Divider */}
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="h-px w-16 bg-gray-400"></div>
              <span className="text-sm text-accent">or</span>
              <div className="h-px w-16 bg-gray-400"></div>
            </div>

            {/* Google */}
            <button
              onClick={handleSignInWithGoogle}
              type="button"
              className="btn bg-white border-gray-200 hover:bg-pink-500 hover:text-white mt-2"
            >
              <FcGoogle />
              Continue with Google
            </button>
          </fieldset>
        </form>
        <p className="text-center text-gray-700 font-semibold">
          Already have an account?{" "}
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

export default Register;
