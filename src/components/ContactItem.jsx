import PhoneIcon from "../assets/ContactPage/ContactPage_phone_icon.svg";
import MessageIcon from "../assets/ContactPage/ContactPage_message_icon.svg";
import LocationIcon from "../assets/ContactPage/ContactPage_mapLocation_icon.svg";

const ContactItem = (props) => {
  return (
    <div className={"contact_item contact_item_" + props.kind}>
      <span className="contact_icon_box">
        {props.kind === "phone" && (
          <img
            className="contact_icon_phone"
            src={PhoneIcon}
            alt="phone icon"
          />
        )}
        {props.kind === "email" && (
          <img
            className="contact_icon_email"
            src={MessageIcon}
            alt="message icon"
          />
        )}
        {props.kind === "address" && (
          <img
            className="contact_icon_address"
            src={LocationIcon}
            alt="location icon"
          />
        )}
      </span>
      <div className="contact_text_wrapper">
        <p className="contact_line contact_line_1">{props.lineOne}</p>
        {props.lineTwo && (
          <p className="contact_line contact_line_2">{props.lineTwo}</p>
        )}
        {props.lineThree && (
          <p className="contact_line contact_line_3">{props.lineThree}</p>
        )}
      </div>
    </div>
  );
};

export default ContactItem;
