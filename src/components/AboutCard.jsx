import "../css/aboutCard.css";
import "../css/aboutCardMedia.css";

const AboutCard = (props) => {
  return (
    <div className={"about_card about_card_" + props.size}>
      <p className="about_card_title">{props.title}</p>
      <p className="about_card_text">{props.text}</p>
    </div>
  );
};

export default AboutCard;
