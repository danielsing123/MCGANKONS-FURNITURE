import "../../css/successfulClientProfileChange.css";
import "../../css/successfulClientProfileChangeMedia.css";

const SuccessfulClientProfileChange = () => {
  return (
    <main className="successful_profile_change_page">
      <section className="successful_profile_change_card">
        <h1 className="successful_profile_change_title">
          Changes saved successfully
        </h1>
        <p className="successful_profile_change_message">
          Your profile information has been updated.
        </p>
        <button className="successful_profile_change_button">
          Back to profile
        </button>
      </section>
    </main>
  );
};

export default SuccessfulClientProfileChange;
