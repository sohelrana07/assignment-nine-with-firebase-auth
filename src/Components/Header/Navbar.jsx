import React, { use } from "react";
import { AiOutlineProduct, AiTwotoneHome } from "react-icons/ai";
import { HiOutlineUserCircle } from "react-icons/hi";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../Contexts/AuthContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, setUser, logOutUser } = use(AuthContext);
  const navigate = useNavigate();

  const handleLogOut = () => {
    logOutUser()
      .then(() => {
        setUser(null);
        toast.success("SignOut successful");
        navigate("/auth/login");
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const links = (
    <>
      <li>
        <NavLink
          className={({ isActive }) =>
            `flex gap-1 items-start font-medium ${
              isActive ? "border border-purple-600 text-primary" : ""
            }
              `
          }
          to="/"
        >
          <AiTwotoneHome size={19} /> Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            `flex gap-1 items-start font-medium ${
              isActive ? "border border-purple-600 text-primary" : ""
            }
              `
          }
          to="/all-products"
        >
          <AiOutlineProduct size={19} />
          All Products
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            `flex gap-1 items-start font-medium ${
              isActive ? "border border-purple-600 text-primary" : ""
            }
              `
          }
          to="/profile"
        >
          <HiOutlineUserCircle size={19} />
          My Profile
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm lg:px-10">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow z-50 gap-1"
          >
            {links}
          </ul>
        </div>
        <Link
          to="/"
          className="text-xl font-extrabold text-primary tracking-wide drop-shadow-lg flex items-center gap-0.5"
        >
          <img src="/logo.png" alt="" className="w-9" />
          <span className="mt-0.5">
            TOY<span className="text-purple-600">VERSE</span>
          </span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-1">{links}</ul>
      </div>
      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="rounded-full p-0.5 bg-gradient-to-tr from-primary to-pink-500">
                <img
                  title={user?.displayName}
                  alt=""
                  src={
                    user?.photoURL ||
                    "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
                  }
                  className="w-16 h-full object-cover rounded-full overflow-hidden bg-base-100"
                />
              </div>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 space-y-1 shadow font-medium z-50"
            >
              <li>
                <Link
                  to="/profile"
                  className="justify-between border border-base-100 hover:border hover:border-purple-600 hover:text-primary"
                >
                  Profile
                </Link>
              </li>
              <li>
                <button
                  onClick={handleLogOut}
                  className="border border-base-100 hover:border hover:border-purple-600 hover:text-primary"
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/auth/login" className="btn my-btn px-6 h-fit py-2">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
