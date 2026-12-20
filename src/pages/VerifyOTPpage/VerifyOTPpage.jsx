import { Link } from "react-router";
import Logo from "../../components/Logo";
import Button from "../../components/Button";
import "../../css/signUp.css";
import "../../css/signUpMedia.css";
import "../../css/verifyOtp.css";
import "../../css/verifyOtpMedia.css";

const VerifyOTPpage = () => {
  return (
    <main className="signup_page">
      <section className="signup_top">
        <Logo />
      </section>
      <section className="signup_card_wrapper">
        <form className="signup_card verify_card">
          <h2 className="verify_title">OTP Verification</h2>
          <p className="verify_sub_text">
            Enter the 6- digit code we sent to
            <br />
            your email adress
          </p>
          <div className="otp_boxes_row">
            <input className="otp_box" type="text" maxLength="1" />
            <input className="otp_box" type="text" maxLength="1" />
            <input className="otp_box" type="text" maxLength="1" />
            <input className="otp_box" type="text" maxLength="1" />
            <input className="otp_box" type="text" maxLength="1" />
            <input className="otp_box" type="text" maxLength="1" />
          </div>
          <div className="verify_btn_wrapper">
            <Button text="Verify" variant="filled" />
          </div>
          <p className="resend_text">Resend in 50s</p>
          <p className="signup_login_text verify_login_text">
            Already have an account?
            <Link className="signup_login_link" to="/login">
              Log In
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
};

export default VerifyOTPpage;
