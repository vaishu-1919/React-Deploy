import { useNavigate } from "react-router-dom";
import mpc from "../assets/mpc.jpg";
import bipc from "../assets/bipc.jpg";

const Career = () => {
  const navigate = useNavigate();

  return (
    <section className="career">

      <h1>Choose Your Intermediate Stream</h1>

      <div className="career-box">

        <div className="stream-card">
          <img src={mpc} alt="MPC" />

          <h2>MPC</h2>

          <button onClick={() => navigate("/mpc")}>
            Explore Careers
          </button>
        </div>

        <div className="stream-card">
          <img src={bipc} alt="BiPC" />

          <h2>BiPC</h2>

          <button onClick={() => navigate("/bipc")}>
            Explore Careers
          </button>
        </div>

      </div>

    </section>
  );
};

export default Career;