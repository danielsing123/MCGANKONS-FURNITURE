import { FaFacebook, FaTwitter } from "react-icons/fa";
import instagramIcon from "../assets/ContactPage/ContactPage_instagram_icon.svg";

const SocialItem = (props) => {
  return (
    <div className="social_item">
      <span className={"social_icon_wrapper social_" + props.kind}>
        {props.kind === "facebook" && <FaFacebook />}
        {props.kind === "twitter" && <FaTwitter />}
        {props.kind === "instagram" && (
          <img
            className="social_svg_icon"
            src={instagramIcon}
            alt="Instagram"
          />
        )}
      </span>
      <span className="social_label">{props.label}</span>
    </div>
  );
};

export default SocialItem;
