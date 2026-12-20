import FurnitureCard from "../../components/FurnitureCard";
import FurnitureTab from "../../components/FurnitureTab";
import FurnitureCheckbox from "../../components/FurnitureCheckbox";
import FurniturePageButton from "../../components/FurniturePageButton";
import "../../css/officeFurniture.css";
import "../../css/officeFurnitureMedia.css";

const OfficeFurniturePage = () => {
  return (
    <main className="furniture_page office_furniture_page">
      <div className="furniture_page_frame office_furniture_frame">
        {/* Page title */}
        <section className="furniture_intro">
          <h1 className="furniture_title">Office furniture</h1>
          <p className="furniture_subtitle">
            Great furniture for a productive, comfortable workspace.
          </p>
        </section>

        {/* Room tabs */}
        <section className="furniture_tabs">
          <FurnitureTab text="All furniture" active={false} />
          <FurnitureTab text="Living room" active={false} />
          <FurnitureTab text="Bedroom" active={false} />
          <FurnitureTab text="Dining room" active={false} />
          <FurnitureTab text="Office" active={true} />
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
            <section className="furniture_filter_section furniture_room_section office_product_section">
              <h3 className="furniture_filter_heading">Product type</h3>
              <FurnitureCheckbox label="Desks" />
              <FurnitureCheckbox label="Office chairs" />
              <FurnitureCheckbox label="Workstations" />
              <FurnitureCheckbox label="Bookshelves" />
              <FurnitureCheckbox label="Meeting tables" />
              <FurnitureCheckbox label="Storage" />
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
                title="Executive Office desk"
                price="₦325,000"
              />
              <FurnitureCard
                image=""
                title="Ergonomic task chair"
                price="₦165,000"
              />
              <FurnitureCard
                image=""
                title="Two-person workstation"
                price="₦385,000"
              />
              <FurnitureCard
                image=""
                title="Open storage bookshelf"
                price="₦145,000"
              />
              <FurnitureCard
                image=""
                title="Boardroom meeting table"
                price="₦520,000"
              />
              <FurnitureCard
                image=""
                title="Mobile filing cabinet"
                price="₦85,000"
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

export default OfficeFurniturePage;
