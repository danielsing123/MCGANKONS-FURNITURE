import FurnitureCard from "../../components/FurnitureCard";
import FurnitureTab from "../../components/FurnitureTab";
import FurnitureCheckbox from "../../components/FurnitureCheckbox";
import FurniturePageButton from "../../components/FurniturePageButton";
import "../../css/allFurniturePage1.css";
import "../../css/allFurniturePage1Media.css";
import { Link } from "react-router";

const AllFurniturePage1 = () => {
  return (
    <main className="furniture_page">
      <div className="furniture_page_frame">
        {/* Page title */}
        <section className="furniture_intro">
          <h1 className="furniture_title">All furniture</h1>
          <p className="furniture_subtitle">
            Explore furniture for every room, all in one place.
          </p>
        </section>

        {/* Room tabs */}
        <section className="furniture_tabs">
          <FurnitureTab text="All furniture" active={true} />
          <FurnitureTab text="Living room" active={false} />
          <FurnitureTab text="Bedroom" active={false} />
          <FurnitureTab text="Dining room" active={false} />
          <FurnitureTab text="Office" active={false} />
        </section>

        {/* Filter and sorting row */}
        <section className="furniture_toolbar">
          <div className="furniture_filter_summary">
            <h2 className="furniture_filter_title">Filter by</h2>
            <button className="furniture_clear_button">Clear all</button>
            <span className="furniture_product_count">24 products</span>
          </div>
          <button className="furniture_sort_button">Sort by: Featured</button>
        </section>

        {/* Filter sidebar and products */}
        <section className="furniture_shop_layout">
          <aside className="furniture_sidebar">
            {/* Room filters */}
            <section className="furniture_filter_section furniture_room_section">
              <h3 className="furniture_filter_heading">Room</h3>
              <FurnitureCheckbox label="Living room" />
              <FurnitureCheckbox label="Bedroom" />
              <FurnitureCheckbox label="Dining room" />
              <FurnitureCheckbox label="Office" />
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
                title="Lounge three-seater sofa"
                price="₦350,000"
              />
              <FurnitureCard
                image=""
                title="Upholstered king bed"
                price="₦650,000"
              />
              <FurnitureCard
                image=""
                title="Six-seater dining set"
                price="₦550,000"
              />
              <FurnitureCard
                image=""
                title="Executive office desk"
                price="₦325,000"
              />
              <FurnitureCard
                image=""
                title="Accent lounge chair"
                price="₦180,000"
              />
              <FurnitureCard
                image=""
                title="Oak bedside table"
                price="₦85,000"
              />
              <FurnitureCard
                image=""
                title="Upholstered dining chair"
                price="₦100,000"
              />
              <FurnitureCard
                image=""
                title="Ergonomic task chair"
                price="₦165,000"
              />
              <FurnitureCard
                image=""
                title="Oak coffee table"
                price="₦125,000"
              />
              <FurnitureCard
                image=""
                title="Three-door wardrobe"
                price="₦485,000"
              />
              <FurnitureCard
                image=""
                title="Round oak dining table"
                price="₦295,000"
              />
              <FurnitureCard
                image=""
                title="Two-person workstation"
                price="₦385,000"
              />
            </section>

            {/* Pagination */}
            <section className="furniture_pagination_row">
              <p className="furniture_pagination_text">
                Showing 1–12 of 24 products
              </p>
              <div className="furniture_pagination">
                <FurniturePageButton
                  text="Previous"
                  active={false}
                  disabled={true}
                />
                <FurniturePageButton text="1" active={true} disabled={false} />
                <Link to="/all-furniture-page-2">
                  <FurniturePageButton
                    text="2"
                    active={false}
                    disabled={false}
                  />
                </Link>
                <FurniturePageButton
                  text="Next"
                  active={false}
                  disabled={false}
                />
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

export default AllFurniturePage1;
