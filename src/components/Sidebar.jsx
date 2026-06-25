import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import NavLogo from "./Navlogo";

const Sidebar = ({ selectedtab, setselectedtab }) => {
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark"
      style={{ width: "180px", minHeight: "100vh" }}
    >
      <a
        href="/"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
      >
        <svg
          className="bi pe-none me-2"
          width="40"
          height="32"
          aria-hidden="true"
        >
          <use xlinkHref="#bootstrap"></use>
        </svg>
        <span className="fs-4">
          <NavLogo></NavLogo>

    
        </span>
      </a>

      <hr />

      <ul className="nav nav-pills flex-column mb-auto">
        <li
          className="nav-item"
          onClick={() => {
            console.log("Home is Clicked");
            setselectedtab("Home");
          }}
        >
          <a
            href="#"
            className={`nav-link text-white ${selectedtab === "Home" && "active"}`}
            aria-current="page"
          >
            Home
          </a>
        </li>
        <li
          className="nav-item"
          onClick={() => {
            console.log("clicked create post");
            setselectedtab("Create Post");
          }}
        >
          <a
            href="#"
            className={`nav-link  text-white ${selectedtab === "Create Post" && "active"} `}
          >
            Create Post
          </a>
        </li>
      </ul>

      <hr />

      <div className="dropdown">
        <a
          href="#"
          className="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <img
            src="https://github.com/mdo.png"
            alt="user"
            width="32"
            height="32"
            className="rounded-circle me-2"
          />
          <strong>mdo</strong>
        </a>
        <ul className="dropdown-menu dropdown-menu-dark text-small shadow">
          <li>
            <a className="dropdown-item" href="#">
              New project...
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Settings
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Profile
            </a>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Sign out
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
