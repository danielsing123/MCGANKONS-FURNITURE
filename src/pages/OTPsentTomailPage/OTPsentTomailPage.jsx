import { Link } from "react-router";
import { BsCheckLg } from "react-icons/bs";
import Logo from "../../components/Logo";
import Button from "../../components/Button";
import "../../css/signUp.css";
import "../../css/signUpMedia.css";
import "../../css/OTPsentToMail.css";
import "../../css/OTPsentToMailMedia.css";

const OTPsentToMail = () => {
  return (
    <main className="signup_page">
      <section className="signup_top">
        <Logo />
      </section>
      <section className="signup_card_wrapper">
        <div className="signup_card otp_sent_empty_card"></div>
      </section>
      <section className="otp_sent_overlay">
        <div className="otp_sent_box">
          <span className="otp_sent_check">
            <BsCheckLg />
          </span>
          <h2 className="otp_sent_title">Email has been sent!</h2>
          <p className="otp_sent_text">Check your mailbox to verify OTP</p>
          <div className="otp_sent_btn_wrapper">
            <Link to="/verify-otp">
              <Button text="Continue" variant="filled" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OTPsentToMail;
