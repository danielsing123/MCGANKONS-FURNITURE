import VectorIcon from "../../assets/uncodedPages/ProductPage/accentLoungeProductPageInfo/Vector.svg";
import "../../css/productPageInfo.css";
import "../../css/productPageInfoMedia.css";

const ProductPageInfo = (props) => {
  const collectionLabel = props.collectionLabel ? props.collectionLabel : "Living room";
  const productTypeLabel = props.productTypeLabel ? props.productTypeLabel : "Accent seating";
  const collectionTag = props.collectionTag ? props.collectionTag : "THE LIVING EDIT";
  const productTitle = props.productTitle ? props.productTitle : "Accent lounge chair";
  const productPrice = props.productPrice ? props.productPrice : "₦180,000.00";
  const productDescription = props.productDescription ? props.productDescription : "From the living room collection. Review your selection and delivery total below.";
  const finishLabel = props.finishLabel ? props.finishLabel : "As pictured";
  const stockStatus = props.stockStatus ? props.stockStatus : "In stock";
  const deliverySummary = props.deliverySummary ? props.deliverySummary : "Standard delivery · ₦40.00";
  const quantity = props.quantity ? props.quantity : 1;
  const subtotal = props.subtotal ? props.subtotal : "₦180,000.00";
  const deliveryFee = props.deliveryFee ? props.deliveryFee : "₦40.00";
  const totalPrice = props.totalPrice ? props.totalPrice : "₦180,040.00";

  return (
    <main className="product_info_page">
      <div className="product_info_frame">
        {/* Breadcrumb */}
        <p className="product_info_breadcrumb">
          Home / {collectionLabel} / {productTypeLabel} / {productTitle}
        </p>

        {/* Main product section */}
        <section className="product_info_main">
          <div className="product_info_gallery">
            <div className="product_info_main_image">
              {props.collectionTag ? (
                <span className="product_info_collection_tag">
                  {collectionTag}
                </span>
              ) : (
                null
              )}
              {props.mainProductImage ? (
                <img
                  className="product_info_main_photo"
                  src={props.mainProductImage}
                  alt={productTitle}
                />
              ) : (
                <div className="product_info_main_placeholder"></div>
              )}
            </div>

            {/* A closer look */}
            <div className="product_info_thumbnails">
              {props.thumbnailImage1 ? (
                <img
                  className="product_info_thumbnail"
                  src={props.thumbnailImage1}
                  alt={productTitle}
                />
              ) : (
                <div className="product_info_thumbnail_placeholder"></div>
              )}
              {props.thumbnailImage2 ? (
                <img
                  className="product_info_thumbnail"
                  src={props.thumbnailImage2}
                  alt={productTitle}
                />
              ) : (
                <div className="product_info_thumbnail_placeholder"></div>
              )}
              <div className="product_info_closer_look">
                <h2>A closer look</h2>
                <p>See the finish and details in the product photo.</p>
              </div>
            </div>
          </div>

          {/* Product details */}
          <div className="product_info_details">
            <p className="product_info_upper_label">
              {collectionLabel} / {productTypeLabel}
            </p>
            <h1 className="product_info_title">{productTitle}</h1>
            <p className="product_info_price">{productPrice}</p>
            <p className="product_info_description">{productDescription}</p>

            <div className="product_info_divider"></div>

            <div className="product_info_finish">
              <span>Finish</span>
              <strong>{finishLabel}</strong>
            </div>

            <div className="product_info_quantity">
              <span className="product_info_quantity_label">Quantity</span>
              <div className="product_info_quantity_row">
                <div className="product_info_quantity_box">{quantity}</div>
                <button className="product_info_cart_button">
                  ✓ Added to your cart
                </button>
              </div>
            </div>

            <div className="product_info_stock_row">
              <span className="product_info_stock">
                <span className="product_info_stock_dot"></span>
                {stockStatus}
              </span>
              <span className="product_info_delivery_summary">
                {deliverySummary}
              </span>
            </div>

            <div className="product_info_divider"></div>

            <section className="product_info_details_section">
              <h2>Product details</h2>
              <div className="product_info_details_grid">
                <div>
                  <span>COLLECTION</span>
                  <strong>{collectionLabel}</strong>
                </div>
                <div>
                  <span>PRODUCT TYPE</span>
                  <strong>{productTypeLabel}</strong>
                </div>
              </div>
            </section>

            <div className="product_info_divider"></div>

            {/* Delivery and returns */}
            <button className="product_info_delivery_row">
              <span>Delivery &amp; returns</span>
              <img src={VectorIcon} alt="" />
            </button>
          </div>
        </section>

        {/* Your cart summary */}
        <section className="product_info_cart_summary">
          <div className="product_info_cart_item">
            {props.cartSummaryImage ? (
              <img
                className="product_info_cart_image"
                src={props.cartSummaryImage}
                alt={productTitle}
              />
            ) : (
              <div className="product_info_cart_image_placeholder"></div>
            )}
            <div className="product_info_cart_item_text">
              <h2>{productTitle}</h2>
              <p>Quantity: {quantity}</p>
              <strong>{subtotal}</strong>
            </div>
            <button className="product_info_remove_item">Remove item</button>
          </div>

          <div className="product_info_checkout">
            <div className="product_info_checkout_line">
              <span>Subtotal</span>
              <strong>{subtotal}</strong>
            </div>
            <div className="product_info_checkout_line">
              <span>Delivery (standard)</span>
              <strong>{deliveryFee}</strong>
            </div>
            <div className="product_info_checkout_divider"></div>
            <div className="product_info_checkout_total">
              <span>Total</span>
              <strong>{totalPrice}</strong>
            </div>
            <button className="product_info_payment_button">
              Proceed to payment →
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProductPageInfo;
