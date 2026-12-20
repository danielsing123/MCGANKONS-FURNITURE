// import React from "react";
import "../../css/shop.css";
import "../../css/shopMedia.css";
import ShopHero from "../../components/ShopHero";
import Gap from "../../components/Gap";
import ShopSidebar from "../../components/ShopSidebar";
import ProductCard from "../../components/ProductCard";
import ModernSofaPic from "../../assets/shop_Paage/modern_sofa.png";
import LuxuryArmchairPic from "../../assets/shop_Paage/luxury_armchair.png";
import GlassTablePic from "../../assets/shop_Paage/glass_coffee_table.jpg";
import ElegantBedPic from "../../assets/shop_Paage/elegant_bed.jpg";
import DiningSetPic from "../../assets/shop_Paage/dining_set.jpg";
import WardrobePic from "../../assets/shop_Paage/wardrobe.jpg";

const ShopPage = () => {
  return (
    <>
      <ShopHero />
      <Gap size="small" />
      <section className="main_shop">
        <div className="shop_inner">
          <div className="sort_row">
            <button className="sort_btn">Sort by: Default</button>
          </div>
          <div className="shop_body">
            <ShopSidebar />
            <div className="products_grid">
              <ProductCard
                image={ModernSofaPic}
                name="Modern Sofa"
                price="₦450,000"
                rating="4.8"
                reviews={120}
              />
              <ProductCard
                image={LuxuryArmchairPic}
                name="Luxury Armchair"
                price="₦200,000"
                rating="4.7"
                reviews={98}
              />
              <ProductCard
                image={GlassTablePic}
                name="Glass coffee Table"
                price="₦180,000"
                rating="4.7"
                reviews={80}
              />
              <ProductCard
                image={ElegantBedPic}
                name="Elegant Bed"
                price="₦650,000"
                rating="4.8"
                reviews={100}
              />
              <ProductCard
                image={DiningSetPic}
                name="Dining Set"
                price="₦400,000"
                rating="4.8"
                reviews={94}
              />
              <ProductCard
                image={WardrobePic}
                name="Wardrobe"
                price="₦300,000"
                rating="4.6"
                reviews={79}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopPage;
