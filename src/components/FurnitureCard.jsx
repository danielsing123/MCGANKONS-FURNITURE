import "../css/allFurniturePage1.css";

const FurnitureCard = (props) => {
  return (
    <article className="furniture_card">
      {props.image ? (
        <img
          className="furniture_card_image"
          src={props.image}
          alt={props.title}
        />
      ) : (
        <div className="furniture_card_image_placeholder"></div>
      )}
      <h3 className="furniture_card_title">{props.title}</h3>
      <p className="furniture_card_price">{props.price}</p>
      <button className="furniture_card_button">Add to cart</button>
    </article>
  );
};

export default FurnitureCard;
