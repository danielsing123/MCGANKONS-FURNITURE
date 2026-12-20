import "../css/header.css";
import "../css/headerMedia.css";
import { Link } from "react-router";

const Logo = () => {
  return (
    <Link to="/">
      <aside className="mcankonsLogoHolder">
        <h1 className="mcgankons_text_wrapper">McGankons</h1>
      </aside>
    </Link>
  );
};

export default Logo;
