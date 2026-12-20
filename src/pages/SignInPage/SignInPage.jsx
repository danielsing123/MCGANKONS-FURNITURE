import { useState } from "react";
import Logo from "../../components/Logo";
import FormField from "../../components/FormField";
import PasswordField from "../../components/PasswordField";
import Button from "../../components/Button";
import SocialButton from "../../components/SocialButton";
import "../../css/signUp.css";
import "../../css/signUpMedia.css";
import "../../css/signInPage.css";
import "../../css/signInPageMedia.css";
import { Link } from "react-router";

const SignInPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="signup_page">
      <section className="signup_top">
        <Logo />
      </section>
      <section className="signup_card_wrapper">
        <form className="signup_card signin_card">
          <h2 className="signin_title">Sign In</h2>
          <p className="signin_sub_text">
            Continue with Organic stores and make
            <br />a greater impact in your Life!
          </p>
          <FormField
            type="email"
            placeholder="Email"
            value={email}
            onType={setEmail}
            error=""
          />
          <PasswordField
            placeholder="Pasword"
            value={password}
            onType={setPassword}
            error=""
          />
          <Link to="/forgot-password">
            <div className="forgot_wrapper">
              <span className="forgot_text">Forgot password?</span>
            </div>
          </Link>
          <div className="login_btn_wrapper">
            <Button text="Log In" variant="filled" />
          </div>
          <p className="signup_agree_text">
            Signing up for a Webflow account means
            <br />
            you agree to the <b>Privacy Policy</b> and <b>Terms of Service.</b>
          </p>
          <div className="or_row signin_or_row">
            <span className="or_line"></span>
            <span className="or_text">Or</span>
            <span className="or_line"></span>
          </div>
          <div className="social_login_wrapper signin_social_wrapper">
            <SocialButton kind="google" text="Continue with google" />
            <SocialButton kind="apple" text="Continue with Apple" />
          </div>
        </form>
      </section>
    </main>
  );
};

export default SignInPage;
