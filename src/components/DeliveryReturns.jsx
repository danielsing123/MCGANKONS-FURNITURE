import { Link } from "react-router";
import "../css/deliveryReturns.css";
import "../css/deliveryReturnsMedia.css";

const DeliveryReturns = (props) => {
  return (
    <>
      <div className="delivery_overlay" onClick={props.onClose}></div>
      <section className="delivery_popup">
        <h1 className="delivery_title">Delivery & returns</h1>
        <p className="delivery_text">
          Standard delivery is shown in your order summary. For delivery
          arrangements or help with a return, contact McGankons.
        </p>
        <p className="delivery_contact">
          09060006682
          <br />
          info@mcgankons.com
        </p>
        <Link
          to="/contact"
          className="delivery_btn_filled"
          onClick={props.onClose}
        >
          Contact us
        </Link>
        <button className="delivery_btn_outline" onClick={props.onClose}>
          Continue browsing
        </button>
      </section>
    </>
  );
};

export default DeliveryReturns;
