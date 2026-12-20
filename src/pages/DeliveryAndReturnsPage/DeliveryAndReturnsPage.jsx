import Button from "../../components/Button";
import "../../css/deliveryAndReturns.css";
import "../../css/deliveryAndReturnsMedia.css";

const DeliveryAndReturnsPage = () => {
  return (
    <main className="delivery_returns_page">
      <section className="delivery_returns_content">
        <h1 className="delivery_returns_title">Delivery &amp; returns</h1>
        <p className="delivery_returns_copy">
          Standard delivery is shown in your order summary. For delivery
          <br />
          arrangements or help with a return, contact McGankons.
        </p>
        <p className="delivery_returns_phone">09060006682</p>
        <p className="delivery_returns_email">info@mcgankons.com</p>
        <div className="delivery_returns_primary">
          <Button text="Contact us" variant="filled" />
        </div>
        <button className="delivery_returns_secondary">
          Continue browsing
        </button>
      </section>
    </main>
  );
};

export default DeliveryAndReturnsPage;
