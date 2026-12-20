import "../css/pageHero.css";
import "../css/pageHeroMedia.css";
import Button from "./Button";

const PageHero = (props) => {
  return (
    <section className="main_page_hero">
      <div className={"page_hero_wrapper hero_" + props.variant}>
        <aside className="page_hero_left">
          <span className="page_hero_title">{props.title}</span>
          <p className="page_hero_text">{props.text}</p>
          {props.buttonText && (
            <Button text={props.buttonText} variant="filled" />
          )}
          {props.smallText && (
            <p className="page_hero_small">{props.smallText}</p>
          )}
        </aside>
        <aside className="page_hero_right">
          <img
            className="page_hero_img"
            src={props.image}
            alt={props.imageAlt}
          />
        </aside>
      </div>
    </section>
  );
};

export default PageHero;
