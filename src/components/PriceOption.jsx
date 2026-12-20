const PriceOption = (props) => {
  return (
    <label className="price_option">
      <input className="price_checkbox" type="checkbox" />
      <span className="price_text">{props.text}</span>
    </label>
  );
};

export default PriceOption;
