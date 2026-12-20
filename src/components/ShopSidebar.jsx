import "../css/shopSidebar.css";
import "../css/shopSidebarMedia.css";
import CategoryItem from "./CategoryItem";
import PriceOption from "./PriceOption";
import Button from "./Button";
import { Link } from "react-router";

const ShopSidebar = () => {
  return (
    <aside className="shop_sidebar">
      <span className="sidebar_title">Categories</span>
      <div className="category_list">
        <Link to="/living-room">
          <CategoryItem text="Living Room" />
        </Link>
        <Link to="/bedroom">
          <CategoryItem text="Bedroom" />
        </Link>
        <Link to="/dining-room">
          <CategoryItem text="Dining Room" />
        </Link>
        <Link to="/office">
          <CategoryItem text="Office Furnitures" />
        </Link>
      </div>
      <div className="sidebar_line"></div>
      <span className="filter_title">Filter By</span>
      <span className="filter_title filter_price_title">Price</span>
      <div className="price_list">
        <PriceOption text="₦200,000" />
        <PriceOption text="₦450,000" />
        <PriceOption text="₦1,000,000" />
      </div>
      <span className="colour_title">Colour</span>
      <div className="colour_list">
        <span className="colour_dot"></span>
        <span className="colour_dot"></span>
        <span className="colour_dot"></span>
        <span className="colour_dot"></span>
        <span className="colour_dot"></span>
      </div>
      <Button text="Clear filters" variant="outline" />
    </aside>
  );
};

export default ShopSidebar;
