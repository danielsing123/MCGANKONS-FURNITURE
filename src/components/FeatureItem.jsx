import { AiTwotoneSecurityScan } from "react-icons/ai";
import DeliveryIcon from "../assets/delivery_truck.svg";
import ReturnsIcon from "../assets/mail_letter_heart.svg";

const FeatureItem = (props) => {
  return (
    <div
      className={
        props.line === "yes" ? "feature_item feature_line" : "feature_item"
      }
    >
      <span className={"feature_icon_wrapper icon_" + props.kind}>
        {props.kind === "delivery" && (
          <img
            className="feature_svg_icon"
            src={DeliveryIcon}
            alt="delivery truck"
          />
        )}
        {props.kind === "payment" && <AiTwotoneSecurityScan />}
        {props.kind === "returns" && (
          <img
            className="feature_svg_icon"
            src={ReturnsIcon}
            alt="letter with a heart"
          />
        )}
      </span>
      <div className="feature_text_wrapper">
        <p className="feature_title">{props.title}</p>
        <p className="feature_sub_text">{props.text}</p>
      </div>
    </div>
  );
};

export default FeatureItem;
