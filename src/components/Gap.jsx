import { useLocation } from "react-router";
import "../css/gap.css";

const Gap = (props) => {
  const location = useLocation();
  const hideGap =
    location.pathname === "/signup" ||
    location.pathname === "/login" ||
    location.pathname === "/otp-sent" ||
    location.pathname === "/verify-otp" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/delivery-returns" ||
    location.pathname === "/empty-cart" ||
    location.pathname === "/message-confirmation" ||
    location.pathname === "/order-confirmation" ||
    location.pathname === "/profile-change-success" ||
    location.pathname === "/checkout";

  return <>{!hideGap && <div className={"gap_" + props.size}></div>}</>;
};

export default Gap;
