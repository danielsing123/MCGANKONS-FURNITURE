import "../css/collectionCard.css";

const CollectionCard = (props) => {
  return (
    <div className={"collection_card card_" + props.position}>
      <img
        className="collection_card_img"
        src={props.image}
        alt={props.title}
      />
      <p className="collection_card_title">{props.title}</p>
      <p className="collection_card_link">{props.linkText}</p>
    </div>
  );
};

export default CollectionCard;
