import "../css/hero.css";
import "../css/heroMedia.css";
import HeroPic from "../assets/HomePage/mcgankons_hero_pic.webp";
import { Link } from "react-router";
import Button from "../components/Button";

const Hero = (props) => {
  return (
    <section className="main_hero">
      <div className="left_and_right_hero_wrapper">
        <aside className="left_hero_wrapper">
          <section className="leftHero_centre_wrapper">
            <span className="furniture_text_wrapper">
              Furniture for a
              <br />
              Better Living
            </span>
            <p className="considered_design_wrapper">
              Considered design. Lasting comfort.
              <br />
              Find pieces that make a house feel like home.
            </p>
            <div className="hero_btn_wrapper">
              {props.guest ? (
                <Link to="/signup">
                  <Button text="Sign-up" variant="filled" />
                </Link>
              ) : (
                <Link to="/shop">
                  <Button text="Shop Now" variant="filled" />
                </Link>
              )}
              {props.guest ? (
                <Link to="/login">
                  <Button text="Login" variant="outline" />
                </Link>
              ) : (
                <Link to="/all-furniture-page-1">
                  <Button text="Explore Collection" variant="outline" />
                </Link>
              )}
            </div>
            <p className="better_living_text_wrapper">
              Furniture for a Better Living
            </p>
          </section>
        </aside>
        <aside className="right_hero_wrapper">
          <img
            className="hero_img"
            src={HeroPic}
            alt="image_of_a_sitting_room"
          />
        </aside>
      </div>
    </section>
  );
};

export default Hero;
