import { BsCheckLg } from "react-icons/bs";
import Button from "../../components/Button";
import "../../css/messageConfirmation.css";
import "../../css/messageConfirmationMedia.css";

const MessageConfirmationPage = () => {
  return (
    <main className="message_confirmation_page">
      <section className="message_confirmation_content">
        <div className="message_confirmation_heading">
          <BsCheckLg className="message_confirmation_check" />
          <h1>Message preview complete</h1>
        </div>
        <p className="message_confirmation_thank">Thank you for getting in touch.</p>
        <p className="message_confirmation_note">
          This is a prototype demonstration; no message has been sent.
        </p>
        <div className="message_confirmation_primary">
          <Button text="Back to contact" variant="filled" />
        </div>
      </section>
    </main>
  );
};

export default MessageConfirmationPage;
