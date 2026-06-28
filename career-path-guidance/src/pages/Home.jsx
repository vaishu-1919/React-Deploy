import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="home">
      <div className="home-content">
        <h1>Career Path Guidance Portal</h1>

        <p>
          Discover the best career opportunities after Intermediate.
          Explore career options for MPC and BiPC students and choose
          the path that matches your dreams.
        </p>

        <button onClick={() => navigate("/career")}>
          Explore Careers
        </button>
      </div>
    </section>
  );
};

export default Home;