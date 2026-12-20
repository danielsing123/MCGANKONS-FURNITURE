import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { BiCopyright } from "react-icons/bi";
import { useLocation } from "react-router";
import { useState } from "react";
import DeliveryReturns from "./DeliveryReturns";
import "../css/footer.css";
import "../css/footerMedia.css";
import { Link } from "react-router";

const Footer = () => {
  const location = useLocation();
  const [deliveryReturnsVisible, setDeliveryReturnsVisible] = useState(false);
  const closeDeliveryReturns = () => {
    setDeliveryReturnsVisible(false);
  };
  const hideFooter =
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

  return (
    <>
      {hideFooter ? null : (
        <footer className="main_footer">
          <div className="footer_inner">
            <div className="footer_columns">
              <section className="footer_brand_column">
                <span className="footer_logo">McGankons</span>
                <p className="footer_tagline">Furniture for a Better Living</p>
                <p className="footer_contact_text">
                  Contact Us for Interior Design in Lagos Nigeria
                  <br />
                  CONTACT US.
                </p>
                <ul className="footer_contact_list">
                  <li>85B, Awolowo Road</li>
                  <li>Nigeria Railway Corporation</li>
                  <li>Ebute-Metta, Lagos</li>
                  <li>
                    Telephone: <a href="tel:09060006682">09060006682</a>
                  </li>
                  <li>
                    E-mail:{" "}
                    <a href="mailto:info@mcgankons.com">info@mcgankons.com</a>
                  </li>
                </ul>
              </section>
              <section className="footer_links_column">
                <span className="footer_column_title">Explore</span>
                <ul className="footer_links_list">
                  <Link to="/living-room">
                    <li>
                      <a href="#">Living room</a>
                    </li>
                  </Link>
                  <Link to="/bedroom">
                    <li>
                      <a href="#">Bedroom</a>
                    </li>
                  </Link>
                  <Link to="/dining-room">
                    <li>
                      <a href="#">Dining</a>
                    </li>
                  </Link>
                </ul>
              </section>
              <section className="footer_links_column">
                <span className="footer_column_title">Help</span>
                <ul className="footer_links_list">
                  <Link to="/contact">
                    <li>
                      <a href="#">Contact us</a>
                    </li>
                  </Link>
                  <li>
                    <a
                      href="#"
                      className="footer_popup_link"
                      onClick={(event) => {
                        event.preventDefault();
                        setDeliveryReturnsVisible(true);
                      }}
                    >
                      Delivery
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="footer_popup_link"
                      onClick={(event) => {
                        event.preventDefault();
                        setDeliveryReturnsVisible(true);
                      }}
                    >
                      Returns
                    </a>
                  </li>
                </ul>
              </section>
            </div>
            <div className="footer_social_row">
              <div className="footer_social_icons">
                <div className="footer_social_item">
                  <FaFacebook />
                  <span>Facebook</span>
                </div>
                <div className="footer_social_item">
                  <FaTwitter />
                  <span>Twitter</span>
                </div>
                <div className="footer_social_item">
                  <FaInstagram />
                  <span>Instagram</span>
                </div>
              </div>
              <p className="footer_copyright">
                <BiCopyright />
                2026 McGankons.
              </p>
            </div>
            <p className="footer_legal">Privacy policy / Terms & conditions</p>
            <div className="footer_line"></div>
          </div>
        </footer>
      )}
      {deliveryReturnsVisible ? (
        <DeliveryReturns onClose={closeDeliveryReturns} />
      ) : null}
    </>
  );
};

export default Footer;
