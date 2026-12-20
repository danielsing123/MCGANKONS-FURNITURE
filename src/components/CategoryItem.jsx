import CategoryIcon from "../assets/shop_Paage/Group.svg";

const CategoryItem = (props) => {
  return (
    <div className="category_item">
      <img className="category_icon" src={CategoryIcon} alt="category icon" />
      <span className="category_text">{props.text}</span>
    </div>
  );
};

export default CategoryItem;
