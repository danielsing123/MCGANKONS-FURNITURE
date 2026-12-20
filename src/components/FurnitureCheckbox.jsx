import "../css/allFurniturePage1.css";

const FurnitureCheckbox = (props) => {
  return (
    <label className="furniture_checkbox_row">
      <input className="furniture_checkbox" type="checkbox" />
      <span className="furniture_checkbox_label">{props.label}</span>
    </label>
  );
};

export default FurnitureCheckbox;
