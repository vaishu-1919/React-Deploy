import { bipcCourses } from "../data/CareerData";
import CareerCard from "../components/CareerCard";

const Bipc = () => {
  return (
    <section className="course-page">
      <h1>BiPC Career Paths</h1>

      <div className="course-container">
        {bipcCourses.map((course) => (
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

export default Bipc;