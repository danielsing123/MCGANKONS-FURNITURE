import { BsHeart, BsHeartFill, BsStar, BsStarFill } from "react-icons/bs";
import "../css/productCard.css";
import "../css/productCardMedia.css";
import Button from "./Button";
import { useState } from "react";
// import { IoMdHeartEmpty } from "react-icons/io";

const ProductCard = (props) => {
  const [likeStatus, setLikeStatus] = useState(false);
  const [ratingStatus, setRatingStatus] = useState(false);
  const [reviewNum, setReviewNum] = useState(props.reviews);
  function togglelike() {
    setLikeStatus(!likeStatus);
  }

  const toggleRating = () => {
    if (ratingStatus) {
      setReviewNum(reviewNum - 1);
      setRatingStatus(false);
    } else {
      setReviewNum(reviewNum + 1);
      setRatingStatus(true);
    }
  };
  return (
    <div className="product_card">
      <img className="product_img" src={props.image} alt={props.name} />
      <div className="product_info_top">
        <div className="product_name_price">
          <p className="product_name">{props.name}</p>
          <p className="product_price">{props.price}</p>
        </div>
        <span className="product_like">
          {likeStatus ? (
            <BsHeartFill className="liked_heart_icon" onClick={togglelike} />
          ) : (
            <BsHeart onClick={togglelike} />
          )}
          {/* <BsHeart onClick={changeColor} className="heart_icon" /> */}
          {/* <IoMdHeartEmpty onClick={changeColor} className="heart_icon" /> */}
        </span>
      </div>
      <div className="product_rating">
        <span className="product_star">
          {ratingStatus ? (
            <BsStarFill className="liked_star_icon" onClick={toggleRating} />
          ) : (
            <BsStar onClick={toggleRating} />
          )}
        </span>
        <span className="product_rating_num">{props.rating}</span>
        <span className="product_rating_count">({reviewNum})</span>
      </div>
      <Button text="Add to cart" variant="filled" />
    </div>
  );
};

export default ProductCard;
