import { useNavigate } from "react-router-dom";
import "./CareerCard.css";

const CareerCard = ({ title, image, description }) => {
  const navigate = useNavigate();

  return (
    <div className="career-card">
      <img src={image} alt={title} />

      <div className="career-content">
        <h2>{title}</h2>

        <p>{description}</p>

        <button onClick={() => navigate("/connect")}>
          Connect With Us
        </button>
      </div>
    </div>
  );
};

export default CareerCard;