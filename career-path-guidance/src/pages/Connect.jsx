import { useState } from "react";
import Popup from "../components/Popup";

const Connect = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);

    e.target.reset();
  };

  return (
    <section className="connect-page">
      <h1>Connect With Us</h1>

      <form className="connect-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required />

        <input type="email" placeholder="Email" required />

        <input type="tel" placeholder="Phone Number" required />

        <select required>
          <option value="">Select Group</option>
          <option>MPC</option>
          <option>BiPC</option>
        </select>

        <input
          type="text"
          placeholder="Career Interested"
          required
        />

        <textarea
          rows="5"
          placeholder="Message"
        ></textarea>

        <button type="submit">
          Submit
        </button>
      </form>

      {showPopup && (
        <Popup message="Successfully Submitted!" />
      )}
    </section>
  );
};

export default Connect;