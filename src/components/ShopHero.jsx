import "../css/shopHero.css";
import "../css/shopHeroMedia.css";
import HeroDiningPic from "../assets/shop_Paage/hero_dining.jpg";

const ShopHero = () => {
  return (
    <section className="main_shop_hero">
      <div className="shop_hero_wrapper">
        <aside className="shop_hero_left">
          <span className="shop_hero_title">Our Shop</span>
          <p className="shop_hero_sub">
            Shop For Quality Product
            <br />
            At Affordable Price
          </p>
        </aside>
        <aside className="shop_hero_right">
          <img
            className="shop_hero_img"
            src={HeroDiningPic}
            alt="image_of_a_dining_room"
          />
        </aside>
      </div>
    </section>
  );
};

export default ShopHero;
