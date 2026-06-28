import "./Popup.css";

const Popup = ({ message }) => {
  return (
    <div className="popup">
      <h2>✅ {message}</h2>
    </div>
  );
};

export default Popup;