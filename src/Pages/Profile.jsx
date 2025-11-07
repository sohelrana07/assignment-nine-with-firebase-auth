import React, { use, useState } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import { FaUserEdit, FaEnvelope, FaUser, FaUserCheck } from "react-icons/fa";
import { MdPhotoCamera } from "react-icons/md";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";

const Profile = () => {
  const { user, updateUserProfile, setLoading } = use(AuthContext);
  const [updateProfile, setUpdateProfile] = useState(false);
  const navigate = useNavigate();

  const handleUpdateProfile = (e) => {
    e.preventDefault();

    const displayName = e.target.name.value;
    const photoURL = e.target.photo.value;

    console.log({ displayName, photoURL });
    const profile = {
      displayName,
      photoURL,
    };

    updateUserProfile(profile)
      .then(() => {
        toast.success("Profile updated!");
        setTimeout(() => {
          setLoading(false);
          navigate("/profile");
        }, 300);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <title>ToyVerse | Profile Page</title>
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg text-center relative">
        {/* Profile Image */}
        <div className="w-36 h-36 rounded-full p-1 bg-gradient-to-tr from-primary to-pink-500 mx-auto">
          {" "}
          <img
            src={
              user?.photoURL ||
              "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
            }
            alt="Profile"
            className="w-full h-full object-cover rounded-full overflow-hidden bg-white"
          />{" "}
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6 mt-3">
          {updateProfile ? "Edit Profile" : "My Profile"}
        </h1>

        {/* toggling profile info and input field */}
        {updateProfile ? (
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="text-left">
              <label className="text-gray-500 font-medium">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1"
                required
              />
            </div>

            <div className="text-left">
              <label className="text-gray-500 font-medium">Photo URL</label>
              <input
                type="text"
                name="photo"
                placeholder="Enter your photoURL"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1"
              />
            </div>
            <button
              type="submit"
              className="btn w-full bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 text-white py-6 text-lg"
            >
              Save Change
            </button>
          </form>
        ) : (
          <div className="text-left space-y-4">
            {/* Name */}
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <FaUser className="text-purple-600" />
              <div>
                <p className="text-gray-500 text-sm">Full Name</p>
                <h3 className="text-lg font-semibold text-gray-800">
                  {user?.displayName}
                </h3>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <FaEnvelope className="text-purple-600" />
              <div className="overflow-hidden">
                <p className="text-gray-500 text-sm">Email Address</p>
                <h5 className="text-lg font-semibold text-gray-800">
                  {user?.email}
                </h5>
              </div>
            </div>

            {/* photoURL */}
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <MdPhotoCamera className="text-purple-600 shrink-0" size={19} />

              <div className="overflow-hidden">
                <p className="text-gray-500 text-sm">Email Address</p>

                <h5
                  className="text-lg font-semibold text-gray-800 truncate"
                  title={user?.photoURL}
                >
                  {user?.photoURL}
                </h5>
              </div>
            </div>
          </div>
        )}
        {updateProfile ? (
          <p className="text-center text-accent text-sm font-semibold mt-3.5">
            Back To See Info?{" "}
            <button
              onClick={() => window.location.reload()}
              className="text-purple-600 hover:underline cursor-pointer"
            >
              My Profile
            </button>
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setUpdateProfile(!updateProfile)}
            className="w-full btn bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 text-white mt-8 py-6 text-lg"
          >
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;
