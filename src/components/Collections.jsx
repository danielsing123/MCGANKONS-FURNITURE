import { useState } from "react";
import { BsArrowRight } from "react-icons/bs";
import "../css/collections.css";
import "../css/collectionsMedia.css";
import CollectionCard from "./CollectionCard";
import LivingRoomPic from "../assets/HomePage/living_room_furniture.webp";
import BedroomPic from "../assets/bedroom_furniture.jpg";
import DiningPic from "../assets/dining_room_furniture.jpg";
import OfficePic from "../assets/office_furniture.jpg";
import { Link } from "react-router";

const Collections = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="main_collections">
      <div className="collections_inner">
        <div className="collections_top">
          <div className="collections_heading_wrapper">
            <h2 className="collections_heading">Our Collections</h2>
            <p className="collections_sub_text">
              Discover our amazing Furniture collection
            </p>
          </div>
          <Link to="/all-furniture-page-1">
            <span className="view_all_wrapper">
              View All
              <BsArrowRight />
            </span>
          </Link>
        </div>
        <div
          className={
            showAll ? "collections_gallery show_all" : "collections_gallery"
          }
        >
          <Link to="/living-room">
            <CollectionCard
              position="1"
              image={LivingRoomPic}
              title="Living Room Furnitures"
              linkText="Shop Now"
            />
          </Link>
          <Link to="/bedroom">
            <CollectionCard
              position="2"
              image={BedroomPic}
              title="Bedroom Furnitures"
              linkText="Shop Now"
            />
          </Link>
          <Link to="/dining-room">
            <CollectionCard
              position="3"
              image={DiningPic}
              title="Dining Room Furnitures"
              linkText="Shop Now"
            />
          </Link>
          <Link to="/office">
            <CollectionCard
              position="4"
              image={OfficePic}
              title="Office Furnitures"
              linkText="Shop Now"
            />
          </Link>
        </div>
        <button className="show_more_btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show less" : "Show more"}
        </button>
      </div>
    </section>
  );
};

export default Collections;
