import React, { useContext, useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Contexts/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const { loginUser, loginWithGoogle, setLoading, setUser } =
    useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogIn = (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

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

    // signIn
    loginUser(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        toast.success("Login successful");
        setTimeout(() => {
          setLoading(false);
          navigate(location?.state || "/");
        }, 500);
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error(errorMessage);
      });
  };

  // Sign in with google
  const handleLogInWithGoogle = () => {
    loginWithGoogle()
      .then((result) => {
        const user = result.user;
        setUser(user);
        toast.success("Login successful");
        setTimeout(() => {
          setLoading(false);
          navigate(location?.state || "/");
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
        <title>ToyVerse | Login Form</title>
        <h1 className="text-xl font-semibold text-center text-gray-700 mb-2 ">
          Login your account
        </h1>
        <form onSubmit={handleLogIn}>
          <fieldset className="fieldset">
            {/* email field */}
            <label className="label">Email address</label>
            <input
              type="email"
              name="email"
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder="Enter your email address"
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
            <div>
              <Link
                to="/auth/password/reset"
                state={{ email: email }}
                className="link link-hover"
              >
                Forgot password?
              </Link>
            </div>
            <button type="submit" className="btn my-btn mt-4">
              Login
            </button>

            {/* Divider */}
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="h-px w-16 bg-gray-400"></div>
              <span className="text-sm text-accent">or</span>
              <div className="h-px w-16 bg-gray-400"></div>
            </div>

            {/* Google */}
            <button
              onClick={handleLogInWithGoogle}
              type="button"
              className="btn bg-white border-gray-200 hover:bg-pink-500 hover:text-white mt-2"
            >
              <FcGoogle />
              Login with Google
            </button>
          </fieldset>
        </form>

        <p className="text-center text-gray-700 font-semibold">
          Don’t Have An Account ?{" "}
          <Link
            className="text-red-500 hover:underline cursor-pointer"
            to="/auth/register"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
