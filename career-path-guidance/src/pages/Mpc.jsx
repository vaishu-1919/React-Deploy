import { mpcCourses } from "../data/CareerData";
import CareerCard from "../components/CareerCard";

const Mpc = () => {
  return (
    <section className="course-page">
      <h1>MPC Career Paths</h1>

      <div className="course-container">
        {mpcCourses.map((course) => (
          <CareerCard
            key={course.id}
            title={course.title}
            image={course.image}
            description={course.description}
          />
        ))}
      </div>
    </section>
  );
};

export default Mpc;