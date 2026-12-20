import "../../css/homepage.css";
// import Header from "../../components/Header";
import Hero from "../../components/Hero";
import Gap from "../../components/Gap";
import Features from "../../components/Features";
import Collections from "../../components/Collections";
// import Footer from "../../components/Footer";

const HomePage = () => {
  return (
    <body>
      {/* <Header /> */}
      {/* <Gap size="small" /> */}
      <Hero />
      <Gap size="medium" />
      <Features />
      <Gap size="large" />
      <Collections />
      {/* <Gap size="large" /> */}
      {/* <Footer /> */}
    </body>
  );
};

export default HomePage;
