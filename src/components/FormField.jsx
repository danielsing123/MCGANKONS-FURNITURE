import "../css/formField.css";

const FormField = (props) => {
  return (
    <div className="form_field">
      <input
        className={props.error ? "form_input form_input_error" : "form_input"}
        type={props.type}
        placeholder={props.placeholder}
        value={props.value}
        onChange={(e) => props.onType(e.target.value)}
      />
      <p className="form_error_text">{props.error}</p>
    </div>
  );
};

export default FormField;
