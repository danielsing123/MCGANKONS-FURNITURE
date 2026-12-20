import "../css/button.css";

const Button = (props) => {
  return (
    <button
      className={props.variant === "outline" ? "btn_outline" : "btn_filled"}
    >
      {props.text}
    </button>
  );
};

export default Button;
