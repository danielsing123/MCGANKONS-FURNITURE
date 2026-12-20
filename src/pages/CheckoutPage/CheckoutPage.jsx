import { useState } from "react";
import { MdOutlineVerifiedUser } from "react-icons/md";
import "../../css/CheckoutPage.css";
import "../../css/CheckoutPage.media.css";

const CheckoutPage = (props) => {
  const [contactEmail, setContactEmail] = useState(
    props.contactEmail ? props.contactEmail : "",
  );
  const [phoneNumber, setPhoneNumber] = useState(
    props.phoneNumber ? props.phoneNumber : "",
  );
  const [firstName, setFirstName] = useState(
    props.firstName ? props.firstName : "",
  );
  const [lastName, setLastName] = useState(
    props.lastName ? props.lastName : "",
  );
  const [streetAddress, setStreetAddress] = useState(
    props.streetAddress ? props.streetAddress : "",
  );
  const [city, setCity] = useState(props.city ? props.city : "");
  const [state, setState] = useState(props.state ? props.state : "");
  const [postcode, setPostcode] = useState(
    props.postcode ? props.postcode : "",
  );
  const [nameOnCard, setNameOnCard] = useState(
    props.nameOnCard ? props.nameOnCard : "",
  );
  const [cardNumber, setCardNumber] = useState(
    props.cardNumber ? props.cardNumber : "",
  );
  const [expiryDate, setExpiryDate] = useState(
    props.expiryDate ? props.expiryDate : "",
  );
  const [securityCode, setSecurityCode] = useState(
    props.securityCode ? props.securityCode : "",
  );
  const [billingSame, setBillingSame] = useState(true);

  const itemName = props.itemName ? props.itemName : "Modern sofa";
  const itemVariant = props.itemVariant ? props.itemVariant : "Light grey";
  const itemQuantity = props.itemQuantity ? props.itemQuantity : 1;
  const itemCount = props.itemCount ? props.itemCount : "1 ITEM";
  const subtotal = props.subtotal ? props.subtotal : "₦450.00";
  const deliveryFee = props.deliveryFee ? props.deliveryFee : "₦40.00";
  const total = props.total ? props.total : "₦490.00";
  const orderImage = props.orderImage ? props.orderImage : "";

  const handleSubmit = (event) => {
    if (event) {
      event.preventDefault();
    }
    if (props.onSubmit) {
      props.onSubmit();
    }
  };

  return (
    <main className="checkout_page">
      <div className="checkout_frame">
        <header className="checkout_header">
          <h1>Checkout</h1>
          <p className="checkout_intro">
            A few details, and your new comfort is on its way.
          </p>
          <p className="checkout_progress">
            <span>
              <span className="checkout_step_number">01</span> Cart
            </span>
            <span>/</span>
            <span>
              <span className="checkout_step_number">02</span> Delivery &amp;
              payment
            </span>
            <span>/</span>
            <span>
              <span className="checkout_step_number">03</span> Confirmation
            </span>
          </p>
          <p className="checkout_prototype_note">
            Prototype: select each field to use sample details. No payment is
            processed.
          </p>
        </header>

        <div className="checkout_main">
          <form className="checkout_form" onSubmit={handleSubmit}>
            <section className="checkout_section">
              <h2>Contact details</h2>
              <div className="checkout_field_row">
                <label className="checkout_field">
                  <span>Email address</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={contactEmail}
                    onChange={(event) => setContactEmail(event.target.value)}
                    required
                  />
                </label>
                <label className="checkout_field">
                  <span>Phone number</span>
                  <input
                    type="tel"
                    placeholder="+234"
                    value={phoneNumber}
                    onChange={(event) => setPhoneNumber(event.target.value)}
                    required
                  />
                </label>
              </div>
            </section>

            <section className="checkout_section checkout_section_divided">
              <h2>Delivery address</h2>
              <div className="checkout_field_row">
                <label className="checkout_field">
                  <span>First name</span>
                  <input
                    type="text"
                    placeholder="First name"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    required
                  />
                </label>
                <label className="checkout_field">
                  <span>Last name</span>
                  <input
                    type="text"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    required
                  />
                </label>
              </div>

              <label className="checkout_field checkout_full_field">
                <span>Street address</span>
                <input
                  type="text"
                  placeholder="House number and street name"
                  value={streetAddress}
                  onChange={(event) => setStreetAddress(event.target.value)}
                  required
                />
              </label>

              <div className="checkout_field_row">
                <label className="checkout_field">
                  <span>City</span>
                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    required
                  />
                </label>
                <label className="checkout_field">
                  <span>State</span>
                  <input
                    type="text"
                    placeholder="State"
                    value={state}
                    onChange={(event) => setState(event.target.value)}
                    required
                  />
                </label>
                <label className="checkout_field checkout_field_postcode">
                  <span>Postcode (optional)</span>
                  <input
                    type="text"
                    placeholder="Postcode"
                    value={postcode}
                    onChange={(event) => setPostcode(event.target.value)}
                  />
                </label>
              </div>

              <div className="checkout_delivery_card">
                <div className="checkout_delivery_left">
                  <span className="checkout_radio">
                    <span className="checkout_radio_dot"></span>
                  </span>
                  <span className="checkout_delivery_text">
                    <strong>Standard delivery</strong>
                    <small>Delivered to your address</small>
                  </span>
                </div>
                <strong className="checkout_delivery_fee">{deliveryFee}</strong>
              </div>
            </section>

            <section className="checkout_section checkout_section_divided">
              <h2>Payment details</h2>
              <h3>Credit or debit card</h3>

              <label className="checkout_field checkout_full_field">
                <span>Name on card</span>
                <input
                  type="text"
                  placeholder="Full name as shown on card"
                  value={nameOnCard}
                  onChange={(event) => setNameOnCard(event.target.value)}
                  required
                />
              </label>

              <div className="checkout_field_row">
                <label className="checkout_field">
                  <span>Card number</span>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(event) => setCardNumber(event.target.value)}
                    required
                  />
                </label>
                <label className="checkout_field checkout_field_card_small">
                  <span>Expiry date</span>
                  <input
                    type="text"
                    placeholder="MM / YY"
                    value={expiryDate}
                    onChange={(event) => setExpiryDate(event.target.value)}
                    required
                  />
                </label>
                <label className="checkout_field checkout_field_card_small">
                  <span>Security code</span>
                  <input
                    type="text"
                    placeholder="CVC"
                    value={securityCode}
                    onChange={(event) => setSecurityCode(event.target.value)}
                    required
                  />
                </label>
              </div>

              <label className="checkout_billing_row">
                <input
                  type="checkbox"
                  checked={billingSame}
                  onChange={(event) => setBillingSame(event.target.checked)}
                />
                <span>Billing address is the same as delivery address</span>
              </label>
              <p className="checkout_security_note">
                Your payment details are encrypted and securely processed.
              </p>
            </section>
          </form>

          <aside className="checkout_summary">
            <div className="checkout_summary_header">
              <h2>Order summary</h2>
              <span>{itemCount}</span>
            </div>

            <div className="checkout_summary_item">
              {orderImage ? (
                <img src={orderImage} alt={itemName} />
              ) : (
                <div className="checkout_summary_placeholder"></div>
              )}
              <div className="checkout_summary_item_text">
                <strong className="checkout_item_name">{itemName}</strong>
                <span className="checkout_item_variant">
                  {itemVariant}&nbsp; / &nbsp;Quantity {itemQuantity}
                </span>
                <strong className="checkout_item_price">{subtotal}</strong>
              </div>
            </div>

            <div className="checkout_breakdown">
              <div className="checkout_breakdown_row">
                <span>Subtotal</span>
                <strong>{subtotal}</strong>
              </div>
              <div className="checkout_breakdown_row">
                <span>Delivery (standard)</span>
                <strong>{deliveryFee}</strong>
              </div>
              <div className="checkout_breakdown_divider"></div>
              <div className="checkout_breakdown_total">
                <span>Total</span>
                <strong>{total}</strong>
              </div>
            </div>

            <button
              className="checkout_pay_button"
              type="button"
              onClick={handleSubmit}
            >
              Pay {total}
            </button>

            <p className="checkout_terms">
              By placing your order, you agree to our Terms &amp; conditions and
              Privacy policy.
            </p>

            <div className="checkout_trust">
              <div className="checkout_trust_title">
                <MdOutlineVerifiedUser className="checkout_trust_icon" />
                <strong>Secure checkout</strong>
              </div>
              <span>Need a hand with your order?</span>
              <p>Contact us: 09060006682</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
