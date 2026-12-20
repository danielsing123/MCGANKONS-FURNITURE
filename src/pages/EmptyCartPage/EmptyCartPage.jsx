import "../../css/emptyCart.css";
import "../../css/emptyCartMedia.css";

const EmptyCartPage = () => {
  return (
    <main className="empty_cart_page">
      <section className="empty_cart_content">
        <h1 className="empty_cart_title">Your cart is empty</h1>
        <p className="empty_cart_copy">
          Find a piece you love and add it to your cart.
        </p>
        <button className="empty_cart_primary">
          Explore all furniture
        </button>
        <button className="empty_cart_secondary">
          Continue browsing
        </button>
      </section>
    </main>
  );
};

export default EmptyCartPage;
