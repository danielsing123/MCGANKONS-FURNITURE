import "../css/search.css";
import "../css/searchMedia.css";

const SearchDropdown = (props) => {
  const roomOptions = [
    "All furniture",
    "Living room",
    "Bedroom",
    "Dining room",
    "Office",
    "Close search",
  ];

  return (
    <>
      <div className="search_overlay" onClick={props.onClose}></div>
      <section className="search_dropdown">
        <h1 className="search_title">Find your next favourite</h1>
        <h2 className="search_subtitle">Browse furniture by room</h2>
        <div className="search_options">
          {roomOptions.map((option) => (
            <button
              className="search_option"
              key={option}
              onClick={option === "Close search" ? props.onClose : null}
            >
              {option}
            </button>
          ))}
        </div>
      </section>
    </>
  );
};

export default SearchDropdown;
