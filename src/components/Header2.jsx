import "../css/header.css";
import "../css/headerMedia.css";
import "../css/headerGuest.css";
import { LuSearch, LuMenu } from "react-icons/lu";
import { BsCart3 } from "react-icons/bs";
import { BsDot } from "react-icons/bs";
import { Link, useLocation } from "react-router";
import Button from "./Button";
import Logo from "./Logo";
import ProfileIcon from "../assets/profile_icon.svg";
import SearchDropdown from "./SearchDropdown";
import { useState } from "react";

const Header = () => {
  const location = useLocation();
  const isGuest = location.pathname === "/";
  const hideHeader =
    location.pathname === "/signup" ||
    location.pathname === "/login" ||
    location.pathname === "/otp-sent" ||
    location.pathname === "/verify-otp" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/delivery-returns" ||
    location.pathname === "/empty-cart" ||
    location.pathname === "/message-confirmation" ||
    location.pathname === "/order-confirmation" ||
    location.pathname === "/profile-change-success";
  const [searchDropdownVisible, setSearchDropdownVisible] = useState(false);
  const toggleSearchDropdownVisibility = () => {
    setSearchDropdownVisible(!searchDropdownVisible);
  };

  return (
    <>
      {!hideHeader && (
        <header className="mainHeader">
          <div
            className={
              isGuest
                ? "innerHeaderWithUnderline no_line"
                : "innerHeaderWithUnderline"
            }
          >
            <section className="header_logo_nav_search_cart_wrapper">
              <Logo />
              {!isGuest && (
                <nav className="pagesHolder">
                  <ul className="headerLinksWrapper">
                    <Link to="/home">
                      <li className="navPageWrapper navHome">Home</li>
                    </Link>
                    <Link to="/shop">
                      <li className="navPageWrapper navShop">Shop</li>
                    </Link>
                    <Link to="/about">
                      <li className="navPageWrapper navAbout">About</li>
                    </Link>
                    <Link to="/contact">
                      <li className="navPageWrapper navContact">Contact</li>
                    </Link>
                    <li className="navPageWrapper navMenuWrapper">
                      <LuMenu className="menu_icon" />
                    </li>
                  </ul>
                </nav>
              )}
              {!isGuest && (
                <section className="search_Cart_wrapper">
                  {searchDropdownVisible ? (
                    <SearchDropdown onClose={toggleSearchDropdownVisibility} />
                  ) : null}
                  <span
                    className="search_wrapper"
                    onClick={toggleSearchDropdownVisibility}
                  >
                    <LuSearch className="search_icon" />
                    <p className="search_text">Search</p>
                  </span>
                  <Link to="/empty-cart">
                    <span className="cart_wrapper">
                      <span className="cart_icon_holder">
                        <BsCart3 className="cart_icon" />
                        <BsDot className="cart_dot" />
                      </span>
                      <p className="cart_text">Cart (1)</p>
                    </span>
                  </Link>
                  <Link to="/profile">
                    <img
                      className="profile_icon"
                      src={ProfileIcon}
                      alt="profile"
                    />
                  </Link>
                </section>
              )}
              {isGuest && (
                <div className="guest_btn_wrapper">
                  <Link to="/signup">
                    <Button text="Sign-up" variant="filled" />
                  </Link>
                  <Link to="/login">
                    <Button text="Login" variant="outline" />
                  </Link>
                </div>
              )}
            </section>
          </div>
        </header>
      )}
    </>
  );
};

export default Header;
