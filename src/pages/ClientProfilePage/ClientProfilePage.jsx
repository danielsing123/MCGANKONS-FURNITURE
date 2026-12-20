import ProfilePicture from "../../assets/Dune part 3 Paul Atreides Chani.jpeg";
import "../../css/clientProfile.css";
import "../../css/clientProfileMedia.css";

const ClientProfilePage = () => {
  return (
    <main className="client_profile_page">
      <section className="client_profile_content">
        <div className="client_profile_heading">
          <h1>Profile</h1>
          <p>Stay in the loop with your latest updates.</p>
          <span className="client_profile_tab">Profile</span>
        </div>
        <div className="client_profile_avatar">
          <img src={ProfilePicture} alt="profile" />
        </div>
        <div className="client_profile_form">
          <div className="client_profile_field">
            <label>Name</label>
            <input type="text" defaultValue="Kingsley Nemechukwu" />
          </div>
          <div className="client_profile_field">
            <label>Email</label>
            <input type="email" defaultValue="KingsleyNemechukwu@gmail.com" />
          </div>
          <div className="client_profile_field">
            <label>Phone Number</label>
            <input type="tel" defaultValue="08037934132" />
          </div>
          <div className="client_profile_field">
            <label>Surname</label>
            <input type="text" defaultValue="Obidike" />
          </div>
          <div className="client_profile_field">
            <label>Password</label>
            <input type="text" defaultValue="**************" />
          </div>
          <div className="client_profile_field">
            <label>Location</label>
            <input
              type="text"
              defaultValue="37 Prince Festus, Obafemi-Awolowo, Lagos"
            />
          </div>
        </div>
        <div className="client_profile_actions">
          <button className="client_profile_save">Save Changes</button>
          <button className="client_profile_cancel">Cancel</button>
        </div>
      </section>
    </main>
  );
};

export default ClientProfilePage;
