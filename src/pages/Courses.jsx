import "./Courses.css";

function Courses() {
  // ✅ Inline mock course data
  const courses = [
    {
      id: 1,
      code: "CS101",
      name: "Introduction to Computer Science",
      description:
        "Learn the fundamentals of programming, algorithms, and data structures.",
      credits: 4,
      department: "Computer Science",
    },
    {
      id: 2,
      code: "EE201",
      name: "Digital Electronics",
      description:
        "Study logic gates, flip-flops, and circuit design principles.",
      credits: 3,
      department: "Electronics Engineering",
    },
    {
      id: 3,
      code: "ME105",
      name: "Thermodynamics",
      description:
        "Explore the laws of thermodynamics and their engineering applications.",
      credits: 4,
      department: "Mechanical Engineering",
    },
    {
      id: 4,
      code: "MA101",
      name: "Calculus I",
      description:
        "Understand limits, derivatives, integrals, and their applications.",
      credits: 3,
      department: "Mathematics",
    },
    {
      id: 5,
      code: "PH102",
      name: "Physics for Engineers",
      description:
        "Covers mechanics, optics, and electricity with practical experiments.",
      credits: 4,
      department: "Physics",
    },
  ];

  return (
    <div className="courses-page">
      <h1>Courses Offered</h1>
      <p>Explore the various courses available across departments.</p>

      <div className="courses-container">
        {courses.map((course) => (
          <div className="course-card" key={course.id}>
            <div className="course-header">
              <h3>{course.name}</h3>
              <span className="course-code">{course.code}</span>
            </div>
            <p className="course-description">{course.description}</p>
            <div className="course-footer">
              <p>
                <strong>Credits:</strong> {course.credits}
              </p>
              <p>
                <strong>Department:</strong> {course.department}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
