import React from "react";
import Logo from "../../../components/Logo/Logo";
import { Link, NavLink } from "react-router";
import useAuth from "../../../Hooks/UseAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();

  const handleLogOut = () => {
    logOut()
      .then()
      .catch((error) => {
        console.log(error);
      });
  };

  const navLinkClass = ({ isActive }) =>
    `font-medium rounded-lg transition-all duration-300
   hover:text-primary hover:bg-primary/10
   ${isActive ? "text-primary bg-primary/10 font-bold" : ""}`;

  const links = (
    <>
      <li>
        <NavLink to="/services" className={navLinkClass}>
          Services
        </NavLink>
      </li>
      <li>
        <NavLink to="/send-parcel" className={navLinkClass}>
          Send a Parcel
        </NavLink>
      </li>
      <li>
        <NavLink to="/rider" className={navLinkClass}>
          {" "}
          Be a Rider
        </NavLink>
      </li>
      <li>
        <NavLink to="/coverage" className={navLinkClass}>
          Coverage Areas
        </NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink to="/dashboard/my-parcels" className={navLinkClass}>
              My Parcels
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
          </li>
        </>
      )}
      <li>
        <NavLink to="/about-us" className={navLinkClass}>
          About Us
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="w-full">
      <div className="navbar shadow-sm ">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="cursor-pointer lg:hidden ml-4"
            >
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
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <span className=" lg:ml-4">
            <Logo></Logo>
          </span>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">{links}</ul>
        </div>
        {user ? (
          <div className="navbar-end ">
            <a onClick={handleLogOut} className="btn">
              Log Out
            </a>
          </div>
        ) : (
          <div className="navbar-end gap-2">
            <Link to="/login" className="btn">
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn bg-primary hover:bg-secondary hover:text-white"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
