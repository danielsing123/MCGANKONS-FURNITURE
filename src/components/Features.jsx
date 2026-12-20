import "../css/features.css";
import "../css/featuresMedia.css";
import FeatureItem from "./FeatureItem";

const Features = () => {
  return (
    <section className="main_features">
      <div className="features_wrapper">
        <FeatureItem
          kind="delivery"
          title="Free Delivery"
          text="On orders above #500k"
          line="yes"
        />
        <FeatureItem
          kind="payment"
          title="Secure payments"
          text="100% save & secure"
          line="yes"
        />
        <FeatureItem
          kind="returns"
          title="Easy Returns"
          text="Hassle-Free"
          line="no"
        />
      </div>
    </section>
  );
};

export default Features;
