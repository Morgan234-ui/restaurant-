import Globe from "@/lib/svg/Globe";
import Menu from "@/lib/svg/Menu";
import User from "@/lib/svg/User";
import React from "react";

const Header = () => {
  return (
    <React.Fragment>
      <div className="container">
        <title>Cisco's - Healthy Meal</title>
        <meta name="description" content="Find your next Meal away from home" />

        {/* {header} */}
        <header className="header">
          <div className="nav">
            <div className="logo">
              <span> AfricanKitchen</span>
            </div>
            <nav className="navlinks">
              <a href="./">Home</a>
              <a href="/AboutUs">About us</a>
              <a href="/services">Services</a>
            </nav>
            <div className="nav-menu">
              <a href="/orderNow">
                <button className="bookBtn">Order Now</button>
              </a>
            </div>

            <div className="menu-icon">
              <Menu />
            </div>
          </div>
        </header>
      </div>
    </React.Fragment>
  );
};

export default Header;
