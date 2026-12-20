import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import HomePage from "./pages/landingPage/HomePage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ShopPage from "./pages/shopPage/ShopPage";
import Gap from "./components/Gap";
import AboutPage from "./pages/AboutPage/AboutPage";
import ContactPage from "./pages/ContactPage/ContactPage";
import GuestHomePage from "./pages/GuestHomePage/GuestHomePage";
import SignUp from "./pages/SignUp/SignUp";
import Header2 from "./components/Header2";
import SignInPage from "./pages/SignInPage/SignInPage";
import OTPsentToMail from "./pages/OTPsentTomailPage/OTPsentTomailPage";
import VerifyOTPpage from "./pages/VerifyOTPpage/VerifyOTPpage";
import ForgotPassword from "./pages/ForgotPasswordPage/ForgotPassword";
import DeliveryAndReturnsPage from "./pages/DeliveryAndReturnsPage/DeliveryAndReturnsPage";
import EmptyCartPage from "./pages/EmptyCartPage/EmptyCartPage";
import MessageConfirmationPage from "./pages/MessageConfirmationPage/MessageConfirmationPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage/OrderConfirmationPage";
import ClientProfilePage from "./pages/ClientProfilePage/ClientProfilePage";
import SuccessfulClientProfileChange from "./pages/SuccessfulClientProfileChange/SuccessfulClientProfileChange";
import AllFurniturePage1 from "./pages/AllFurniturePage1/AllFurniturePage1";
import AllFurniturePage2 from "./pages/AllFurniturePage2/AllFurniturePage2";
import LivingRoomFurniturePage from "./pages/LivingRoomFurniturePage/LivingRoomfurniturePage";
import BedroomFurniturePage from "./pages/BedroomFurniturePage/BedroomfurniturePage";
import DiningRoomFurniturePage from "./pages/DiningRoomFurniturePage/DiningRoomFurniturePage";
import OfficeFurniturePage from "./pages/OfficeFurniturePage/OfficeFurniturePage";
import ProductPageInfo from "./pages/ProductPageInfo/ProductPageInfo";
import CheckoutPage from "./pages/CheckoutPage/CheckoutPage";

const App = () => {
  return (
    <>
      <BrowserRouter>
        {/* <Header /> */}
        <Header2 />
        <Gap size="small" />
        <Routes>
          <Route path="/" element={<GuestHomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<SignInPage />} />
          <Route path="/otp-sent" element={<OTPsentToMail />} />
          <Route path="/verify-otp" element={<VerifyOTPpage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/delivery-returns"
            element={<DeliveryAndReturnsPage />}
          />
          <Route path="/empty-cart" element={<EmptyCartPage />} />
          <Route
            path="/message-confirmation"
            element={<MessageConfirmationPage />}
          />
          <Route
            path="/order-confirmation"
            element={<OrderConfirmationPage />}
          />
          <Route path="/profile" element={<ClientProfilePage />} />
          <Route
            path="/profile-change-success"
            element={<SuccessfulClientProfileChange />}
          />
          <Route path="/all-furniture-page-1" element={<AllFurniturePage1 />} />
          <Route path="/all-furniture-page-2" element={<AllFurniturePage2 />} />
          <Route path="/living-room" element={<LivingRoomFurniturePage />} />
          <Route path="/bedroom" element={<BedroomFurniturePage />} />
          <Route path="/dining-room" element={<DiningRoomFurniturePage />} />
          <Route path="/office" element={<OfficeFurniturePage />} />
          <Route
            path="/accent-lounge-chair"
            element={
              <ProductPageInfo
                collectionLabel="Living room"
                productTypeLabel="Accent seating"
                collectionTag="THE LIVING EDIT"
                productTitle="Accent lounge chair"
                productPrice="₦180,000.00"
                productDescription="From the living room collection. Review your selection and delivery total below."
                finishLabel="As pictured"
                stockStatus="In stock"
                deliverySummary="Standard delivery · ₦40.00"
                quantity={1}
                subtotal="₦180,000.00"
                deliveryFee="₦40.00"
                totalPrice="₦180,040.00"
                mainProductImage=""
                thumbnailImage1=""
                thumbnailImage2=""
                cartSummaryImage=""
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <CheckoutPage
                itemName="Modern sofa"
                itemVariant="Light grey"
                itemQuantity={1}
                itemCount="1 ITEM"
                subtotal="₦450.00"
                deliveryFee="₦40.00"
                total="₦490.00"
                orderImage=""
              />
            }
          />
        </Routes>
        <Gap size="large" />
        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
