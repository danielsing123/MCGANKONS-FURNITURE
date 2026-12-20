import "../../css/about.css";
import "../../css/aboutMedia.css";
import PageHero from "../../components/PageHero";
import Gap from "../../components/Gap";
import AboutCard from "../../components/AboutCard";
import Button from "../../components/Button";
import AboutHeroPic from "../../assets/AboutPage/AboutHero_tush.jpg";
import TeamAtWorkPic from "../../assets/AboutPage/About_TeamAtWork.jpg";

const AboutPage = () => {
  return (
    <>
      <PageHero
        variant="about"
        title="Your Comfort
        is Our Joy"
        text="Thoughtful furniture for everyday living. Discover pieces
          that bring comfort, character and purpose to your
          space."
        buttonText="Explore our furniture"
        smallText="Furniture for a Better Living"
        image={AboutHeroPic}
        imageAlt="image_of_a_sitting_room"
      />
      <Gap size="small" />
      <section className="main_beyond">
        <div className="beyond_inner">
          <span className="beyond_title">Beyond Furnitures.</span>
          <p className="beyond_text">
            At McGankons Furniture, we don't just create or make good <br />
            furniture we also consider your comfort and happiness.
          </p>
        </div>
      </section>
      <Gap size="medium" />
      <Gap size="medium" />
      <section className="main_available">
        <div className="available_inner">
          <span className="available_title">We Are Always Available.</span>
          <div className="available_cards">
            <AboutCard
              size="wide"
              title="Your Comfort comes first"
              text="Inviting pieces designed for the moments that
                make a house a home. From slow mornings to\nevenings together, choose furniture that feels\nas good as it looks."
            />
            <AboutCard
              size="mid"
              title="Your preferable design"
              text="Useful details and timeless shapes for
                everyday spaces. Thoughtful proportions,\ninviting textures and easy-to-style finishes\nbring a room together without overwhelming it."
            />
            <AboutCard
              size="narrow"
              title="Here to help"
              text="Guidance to help you choose the right furniture
                for your home. Talk through your room, your\nstyle and how you live, so your next piece feels\nlike the right fit."
            />
          </div>
        </div>
      </section>
      <Gap size="medium" />
      <Gap size="small" />
      <section className="main_team">
        <div className="team_inner">
          <img
            className="team_img"
            src={TeamAtWorkPic}
            alt="a_furniture_maker_at_work"
          />
          <div className="team_right">
            <span className="team_title">We care about our users.</span>
            <p className="team_text">
              Good furniture is about more than a finished look. It is about the
              people, the practical details and the care that goes into making a
              piece feel right.
            </p>
            <span className="team_sub_title">A closer look at the details</span>
            <p className="team_small_text">
              From a neatly finished joint to a comfortable seat, the little
              things shape how furniture looks, feels and lives in your home.
            </p>
          </div>
        </div>
      </section>
      <Gap size="medium" />
      <Gap size="small" />
      <section className="main_cta">
        <div className="cta_inner">
          <div className="cta_left">
            <span className="cta_title">We Have All That You Need.</span>
            <p className="cta_text">
              Explore furniture for your living room, bedroom and beyond.
            </p>
          </div>
          <Button text="Shop the collection" variant="filled" />
        </div>
      </section>
    </>
  );
};

export default AboutPage;
