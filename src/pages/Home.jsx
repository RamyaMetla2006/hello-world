import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  // ✅ Inline Mock Data
  const departments = [
    { id: 1, name: "Computer Science", hod: "Dr. A. Kumar", phone: "101" },
    { id: 2, name: "Electronics Engineering", hod: "Dr. S. Rao", phone: "102" },
    { id: 3, name: "Mechanical Engineering", hod: "Dr. R. Patel", phone: "103" },
    { id: 4, name: "Civil Engineering", hod: "Dr. K. Sharma", phone: "104" },
  ];

  const courses = [
    { id: 1, title: "Data Structures", department: "Computer Science", credits: 4 },
    { id: 2, title: "Digital Circuits", department: "Electronics Engineering", credits: 3 },
    { id: 3, title: "Fluid Mechanics", department: "Mechanical Engineering", credits: 4 },
    { id: 4, title: "Structural Analysis", department: "Civil Engineering", credits: 3 },
  ];

  const faculty = [
    { id: 1, name: "Dr. A. Kumar", department: "Computer Science", age: 45 },
    { id: 2, name: "Dr. S. Rao", department: "Electronics Engineering", age: 50 },
    { id: 3, name: "Dr. R. Patel", department: "Mechanical Engineering", age: 42 },
    { id: 4, name: "Dr. K. Sharma", department: "Civil Engineering", age: 47 },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to the University Management System</h1>
        <p>Explore departments, courses, and faculty offered by our university.</p>
      </section>

      {/* Departments Section */}
      <section className="section" id="departments">
        <h2>Departments</h2>
        <div className="card-container">
          {departments.map((dept) => (
            <div
              className="card"
              key={dept.id}
              onClick={() => navigate("/departments")}
            >
              <h3>{dept.name}</h3>
              <p><b>Head:</b> {dept.hod}</p>
              <p><b>Phone:</b> {dept.phone}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses Section */}
      <section className="section" id="courses">
        <h2>Courses</h2>
        <div className="card-container">
          {courses.map((c) => (
            <div
              className="card"
              key={c.id}
              onClick={() => navigate("/courses")}
            >
              <h3>{c.title}</h3>
              <p><b>Department:</b> {c.department}</p>
              <p><b>Credits:</b> {c.credits}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Faculty Section */}
      <section className="section" id="faculty">
        <h2>Faculty</h2>
        <div className="card-container">
          {faculty.map((f) => (
            <div
              className="card"
              key={f.id}
              onClick={() => navigate("/faculty")}
            >
              <h3>{f.name}</h3>
              <p>{f.department}</p>
              <p>Age: {f.age}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
