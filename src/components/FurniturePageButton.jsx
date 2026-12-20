import "../css/allFurniturePage1.css";

const FurniturePageButton = (props) => {
  return (
    <button
      className={
        props.disabled
          ? "furniture_page_button furniture_page_button_disabled"
          : props.active
            ? "furniture_page_button furniture_page_button_active"
            : "furniture_page_button"
      }
    >
      {props.text}
    </button>
  );
};

export default FurniturePageButton;
