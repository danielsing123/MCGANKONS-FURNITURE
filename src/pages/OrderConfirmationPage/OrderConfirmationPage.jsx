import { BsCheckLg } from "react-icons/bs";
import Button from "../../components/Button";
import "../../css/orderConfirmation.css";
import "../../css/orderConfirmationMedia.css";

const OrderConfirmationPage = () => {
  return (
    <main className="order_confirmation_page">
      <section className="order_confirmation_content">
        <div className="order_confirmation_heading">
          <BsCheckLg className="order_confirmation_check" />
          <h1>Order preview complete</h1>
        </div>
        <p className="order_confirmation_thank">
          Thank you for shopping with McGankons.
        </p>
        <p className="order_confirmation_note">
          Prototype preview only — no payment was taken and no order was placed.
        </p>
        <p className="order_confirmation_item">Modern sofa</p>
        <p className="order_confirmation_price">₦490.00</p>
        <div className="order_confirmation_primary">
          <Button text="Continue shopping" variant="filled" />
        </div>
      </section>
    </main>
  );
};

export default OrderConfirmationPage;
