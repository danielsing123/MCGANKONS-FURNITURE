import { useState } from "react";
import { BsEyeFill, BsEyeSlashFill } from "react-icons/bs";
import "../css/formField.css";

const PasswordField = (props) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="form_field">
      <div
        className={
          props.error ? "password_box password_box_error" : "password_box"
        }
      >
        <input
          className="password_input"
          type={showPassword ? "text" : "password"}
          placeholder={props.placeholder}
          value={props.value}
          onChange={(e) => props.onType(e.target.value)}
        />
        <span
          className="eye_wrapper"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <BsEyeSlashFill /> : <BsEyeFill />}
        </span>
      </div>
      <p className="form_error_text">{props.error}</p>
    </div>
  );
};

export default PasswordField;
