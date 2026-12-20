import "../css/header.css";
import "../css/headerMedia.css";
import "../css/headerGuest.css";
import Logo from "./Logo";
import { Link } from "react-router";
import Button from "./Button";

const HeaderGuest = () => {
  return (
    <header className="mainHeader">
      <div className="innerHeaderWithUnderline">
        <section className="header_logo_nav_search_cart_wrapper">
          <Logo />
          <div className="guest_btn_wrapper">
            <Link to="/signup">
              <Button text="Sign-up" variant="filled" />
            </Link>
            <Link to="/login">
              <Button text="Login" variant="outline" />
            </Link>
          </div>
        </section>
      </div>
    </header>
  );
};

export default HeaderGuest;
