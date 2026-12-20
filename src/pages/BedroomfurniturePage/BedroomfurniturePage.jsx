import FurnitureCard from "../../components/FurnitureCard";
import FurnitureTab from "../../components/FurnitureTab";
import FurnitureCheckbox from "../../components/FurnitureCheckbox";
import FurniturePageButton from "../../components/FurniturePageButton";
import "../../css/bedroomFurniture.css";
import "../../css/bedroomFurnitureMedia.css";

const BedroomFurniturePage = () => {
  return (
    <main className="furniture_page bedroom_furniture_page">
      <div className="furniture_page_frame bedroom_furniture_frame">
        {/* Page title */}
        <section className="furniture_intro">
          <h1 className="furniture_title">Bedroom furniture</h1>
          <p className="furniture_subtitle">
            your comfort matters, sleep comfortably.
          </p>
        </section>

        {/* Room tabs */}
        <section className="furniture_tabs">
          <FurnitureTab text="All furniture" active={false} />
          <FurnitureTab text="Living room" active={false} />
          <FurnitureTab text="Bedroom" active={true} />
          <FurnitureTab text="Dining room" active={false} />
          <FurnitureTab text="Office" active={false} />
        </section>

        {/* Filter and sorting row */}
        <section className="furniture_toolbar">
          <div className="furniture_filter_summary">
            <h2 className="furniture_filter_title">Filter by</h2>
            <button className="furniture_clear_button">Clear all</button>
            <span className="furniture_product_count">6 products</span>
          </div>
          <button className="furniture_sort_button">Sort by: Featured</button>
        </section>

        {/* Filter sidebar and products */}
        <section className="furniture_shop_layout">
          <aside className="furniture_sidebar">
            {/* Product type filters */}
            <section className="furniture_filter_section furniture_room_section bedroom_product_section">
              <h3 className="furniture_filter_heading">Product type</h3>
              <FurnitureCheckbox label="Beds" />
              <FurnitureCheckbox label="Bedside tables" />
              <FurnitureCheckbox label="Wardrobes" />
              <FurnitureCheckbox label="Dressers" />
              <FurnitureCheckbox label="Dressing tables" />
              <FurnitureCheckbox label="Benches" />
            </section>

            {/* Price filters */}
            <section className="furniture_filter_section furniture_price_section">
              <h3 className="furniture_filter_heading">Price range</h3>
              <div className="furniture_price_range">
                <button className="furniture_price_box">Min ₦</button>
                <button className="furniture_price_box">Max ₦</button>
              </div>
            </section>

            {/* Material filters */}
            <section className="furniture_filter_section furniture_material_section">
              <h3 className="furniture_filter_heading">Material</h3>
              <FurnitureCheckbox label="Wood" />
              <FurnitureCheckbox label="Fabric" />
              <FurnitureCheckbox label="Leather" />
              <FurnitureCheckbox label="Metal" />
            </section>

            <button className="furniture_apply_button">Apply filters</button>
          </aside>

          <div className="furniture_results">
            <section className="furniture_product_grid">
              <FurnitureCard
                image=""
                title="Upholstered king bed"
                price="₦620,000"
              />
              <FurnitureCard
                image=""
                title="Oak bedside table"
                price="₦85,000"
              />
              <FurnitureCard
                image=""
                title="Three-door wardrobe"
                price="₦485,000"
              />
              <FurnitureCard
                image=""
                title="Six-drawer dresser"
                price="₦240,000"
              />
              <FurnitureCard
                image=""
                title="Bedroom vanity set"
                price="₦195,000"
              />
              <FurnitureCard
                image=""
                title="End-of-bed bench"
                price="₦115,000"
              />
            </section>

            {/* Pagination */}
            <section className="furniture_pagination_row">
              <p className="furniture_pagination_text">
                Showing 1–6 of 6 products
              </p>
              <div className="furniture_pagination">
                <FurniturePageButton text="Previous" active={false} disabled={true} />
                <FurniturePageButton text="1" active={true} disabled={false} />
                <FurniturePageButton text="Next" active={false} disabled={true} />
              </div>
            </section>
          </div>
        </section>

        {/* Service promises */}
        <section className="furniture_service_promises">
          <div className="furniture_service_item">
            <h3>Free delivery</h3>
            <p>On orders above ₦500,000</p>
          </div>
          <div className="furniture_service_item">
            <h3>Secure payments</h3>
            <p>Safe and secure checkout</p>
          </div>
          <div className="furniture_service_item">
            <h3>Easy returns</h3>
            <p>Hassle-free support</p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default BedroomFurniturePage;