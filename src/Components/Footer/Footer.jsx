import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div>
      <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content px-10 pt-14 pb-28">
        <nav>
          <Link
            to="/"
            className="footer-title text-2xl font-extrabold tracking-wide flex items-center gap-1.5"
          >
            <img src="/logo.png" alt="" className="w-9" />
            TOYVERSE <sup>©</sup>
          </Link>
          <p className="text-justify w-full md:w-xs">
            At ToyVerse, we bring you safe, high-quality toys that inspire
            creativity and learning. Enjoy great value, fast shipping, and
            friendly support — because playtime should always be fun and
            worry-free.
          </p>
          <p className="text-justify w-xs"></p>
        </nav>
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Discover Popular Toys</a>
          <a className="link link-hover">Fun & Creative Play Ideas</a>
          <a className="link link-hover">Special Deals & Promotions</a>
          <a className="link link-hover">Toy Brand Partnerships</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <Link className="link link-hover">Terms of Conditions</Link>
          <Link className="link link-hover">Privacy policy</Link>
          <div className="grid grid-flow-col gap-5 mt-1">
            <Link
              to={`https://www.instagram.com/itzmehedi12?igsh=czV1NDdtMWh6MHpm`}
            >
              <FaInstagram size={22} />
            </Link>
            <Link to={`https://www.facebook.com/share/1EQcSFXCfD/`}>
              <FaFacebookF size={22} />
            </Link>
            <Link
              to={`https://x.com/itzmehedi_12?t=KdjZskW-JLd3o_fdSnN6uw&s=09`}
            >
              <FaTwitter size={22} />
            </Link>
          </div>
        </nav>
      </footer>
      <p className="text-center col-span-full bg-[#09090b] text-white pb-10">
        Copyright © 2025 - All right reserved
      </p>
    </div>
  );
};

export default Footer;
