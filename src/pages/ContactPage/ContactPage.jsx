import { BsArrowRight } from "react-icons/bs";
import "../../css/contactHero.css";
import "../../css/contactHeroMedia.css";
import "../../css/contact.css";
import "../../css/contactMedia.css";
import PageHero from "../../components/PageHero";
import Gap from "../../components/Gap";
import ContactItem from "../../components/ContactItem";
import SocialItem from "../../components/SocialItem";
import LadySofaPic from "../../assets/ContactPage/ladySofa.jpg";
import LivingRoomPic from "../../assets/ContactPage/ContactPage_livingRoom.svg";
import DiningRoomPic from "../../assets/ContactPage/ContactPage_DiningRoom.svg";

const ContactPage = () => {
  return (
    <>
      <PageHero
        variant="contact"
        title="Contact Us"
        text="We will love to hear from you"
        image={LadySofaPic}
        imageAlt="a_lady_reading_on_a_sofa"
      />
      <Gap size="small" />
      <section className="main_contact">
        <div className="contact_inner">
          <div className="contact_left">
            <ContactItem
              kind="phone"
              lineOne="+234 906 000 6682"
              lineTwo="Mon -Sat , 8am -6pm"
            />
            <ContactItem kind="email" lineOne="Info@mcGankons.com" />
            <ContactItem
              kind="address"
              lineOne="85B, Awolowo Road"
              lineTwo="Nigeria Railway Corporation"
              lineThree="Ebute-Metta, Lagos"
            />
            <div className="follow_wrapper">
              <span className="follow_title">Follow McGankons</span>
              <div className="social_row">
                <SocialItem kind="facebook" label="Facebook" />
                <SocialItem kind="twitter" label="Twitter" />
                <SocialItem kind="instagram" label="Instagram" />
              </div>
            </div>
          </div>
          <div className="contact_right">
            <input
              className="contact_input"
              type="text"
              placeholder="Your Name"
            />
            <input
              className="contact_input"
              type="text"
              placeholder="Your Email"
            />
            <textarea
              className="contact_textarea"
              placeholder="Your Message"
            ></textarea>
            <button className="contact_send_btn">
              Send Message
              <BsArrowRight />
            </button>
            <p className="contact_prototype_text">
              Prototype: select each field to use sample details. No message is
              sent.
            </p>
          </div>
        </div>
      </section>
      <Gap size="small" />
      <section className="main_contact_gallery">
        <div className="contact_gallery_inner">
          <img
            className="contact_gallery_img"
            src={LivingRoomPic}
            alt="a_living_room"
          />
          <img
            className="contact_gallery_img"
            src={DiningRoomPic}
            alt="a_dining_room"
          />
        </div>
      </section>
    </>
  );
};

export default ContactPage;
