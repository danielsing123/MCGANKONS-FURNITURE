import "../css/allFurniturePage1.css";

const FurnitureTab = (props) => {
  return (
    <button
      className={
        props.active
          ? "furniture_tab furniture_tab_active"
          : "furniture_tab"
      }
    >
      {props.text}
    </button>
  );
};

export default FurnitureTab;
