// import HeaderGuest from "../../components/HeaderGuest";
import Hero from "../../components/Hero";
import Gap from "../../components/Gap";
import Features from "../../components/Features";
import Collections from "../../components/Collections";
// import Footer from "../../components/Footer";

const GuestHomePage = () => {
  return (
    <>
      {/* <HeaderGuest /> */}
      {/* <Gap size="small" /> */}
      <Hero guest={true} />
      <Gap size="medium" />
      <Features />
      <Gap size="large" />
      <Collections />
      {/* <Gap size="large" /> */}
      {/* <Footer /> */}
    </>
  );
};

export default GuestHomePage;
