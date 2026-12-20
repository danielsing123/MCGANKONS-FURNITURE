import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import "../css/socialButton.css";

const SocialButton = (props) => {
  return (
    <button className="social_login_btn">
      <span className="social_login_icon">
        {props.kind === "google" && <FcGoogle />}
        {props.kind === "apple" && <FaApple />}
      </span>
      {props.text}
    </button>
  );
};

export default SocialButton;
