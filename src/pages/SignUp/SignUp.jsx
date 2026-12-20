import { useState } from "react";
import { Link } from "react-router";
import Logo from "../../components/Logo";
import FormField from "../../components/FormField";
import PasswordField from "../../components/PasswordField";
import Button from "../../components/Button";
import SocialButton from "../../components/SocialButton";
import "../../css/signUp.css";
import "../../css/signUpMedia.css";

const SignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [created, setCreated] = useState(false);

  const lettersOnly = /^\p{L}+$/u;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let firstNameError = "";
  if (firstName === "" && submitted) {
    firstNameError = "Please enter your first name";
  } else if (firstName !== "" && !lettersOnly.test(firstName)) {
    firstNameError = "Use letters only, no numbers, spaces or full stops";
  }

  let lastNameError = "";
  if (lastName === "" && submitted) {
    lastNameError = "Please enter your last name";
  } else if (lastName !== "" && !lettersOnly.test(lastName)) {
    lastNameError = "Use letters only, no numbers, spaces or full stops";
  }

  let emailError = "";
  if (email === "" && submitted) {
    emailError = "Please enter your email";
  } else if (email !== "" && !emailPattern.test(email)) {
    emailError = "Enter a valid email, like name@gmail.com";
  }

  let passwordError = "";
  if (password === "" && submitted) {
    passwordError = "Please enter a password";
  } else if (
    password !== "" &&
    (password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password))
  ) {
    passwordError =
      "Use 8 or more letters with uppercase, lowercase and a number";
  }

  let confirmError = "";
  if (confirmPassword === "" && submitted) {
    confirmError = "Please retype your password";
  } else if (confirmPassword !== "" && confirmPassword !== password) {
    confirmError = "Password does not match";
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setCreated(false);
    const allGood =
      firstName !== "" &&
      lastName !== "" &&
      email !== "" &&
      password !== "" &&
      confirmPassword !== "" &&
      firstNameError === "" &&
      lastNameError === "" &&
      emailError === "" &&
      passwordError === "" &&
      confirmError === "";
    if (allGood) {
      setCreated(true);
    }
  };

  return (
    <main className="signup_page">
      <section className="signup_top">
        <Logo />
      </section>
      <section className="signup_card_wrapper">
        <form className="signup_card" onSubmit={handleSubmit} noValidate>
          <h2 className="signup_title">Create an account</h2>
          <p className="signup_sub_text">
            Shop everything you need without the
            <br />
            trip to the supermarket.
          </p>
          <FormField
            type="text"
            placeholder="First Name"
            value={firstName}
            onType={setFirstName}
            error={firstNameError}
          />
          <FormField
            type="text"
            placeholder="Last Name"
            value={lastName}
            onType={setLastName}
            error={lastNameError}
          />
          <FormField
            type="email"
            placeholder="Email"
            value={email}
            onType={setEmail}
            error={emailError}
          />
          <PasswordField
            placeholder="Password"
            value={password}
            onType={setPassword}
            error={passwordError}
          />
          <PasswordField
            placeholder="Confirm Password"
            value={confirmPassword}
            onType={setConfirmPassword}
            error={confirmError}
          />
          <div className="create_btn_wrapper">
            <Button text="Create Account" variant="filled" />
          </div>
          {created && (
            <p className="signup_success_text">
              Account created. You can now log in.
            </p>
          )}
          <p className="signup_agree_text">
            Signing up for a Webflow account means
            <br />
            you agree to the <b>Privacy Policy</b> and <b>Terms of Service.</b>
          </p>
          <p className="signup_login_text">
            Already have an account?
            <Link className="signup_login_link" to="/login">
              Log In
            </Link>
          </p>
          <div className="or_row">
            <span className="or_line"></span>
            <span className="or_text">Or</span>
            <span className="or_line"></span>
          </div>
          <div className="social_login_wrapper">
            <SocialButton kind="google" text="Continue with google" />
            <SocialButton kind="apple" text="Continue with Apple" />
          </div>
        </form>
      </section>
    </main>
  );
};

export default SignUp;
