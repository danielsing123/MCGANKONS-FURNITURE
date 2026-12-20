import Logo from "../../components/Logo";
import Button from "../../components/Button";
import "../../css/signUp.css";
import "../../css/signUpMedia.css";
import "../../css/forgotPassword.css";
import "../../css/forgotPasswordMedia.css";

const ForgotPassword = () => {
  return (
    <main className="signup_page">
      <section className="signup_top">
        <Logo />
      </section>
      <section className="signup_card_wrapper">
        <div className="signup_card forgot_password_card">
          <h2 className="forgot_password_title">Forgot password?</h2>
          <p className="forgot_password_sub_text">
            Input your email or phone number, an email will be sent
            <br />
            to you containing your password.
          </p>
          <div className="forgot_password_field_wrapper">
            <input
              className="forgot_password_input"
              type="text"
              placeholder="Email"
            />
          </div>
          <div className="forgot_password_btn_wrapper">
            <Button text="Send" variant="filled" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default ForgotPassword;
