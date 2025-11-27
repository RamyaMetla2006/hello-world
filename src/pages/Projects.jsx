import "./Projects.css";

function Projects() {
  // ✅ Inline mock data
  const projects = [
    {
      id: 1,
      title: "AI in Healthcare",
      faculty: ["Dr. A. Kumar", "Dr. P. Singh"],
      funding: "Government",
      department: "Computer Science",
    },
    {
      id: 2,
      title: "Renewable Energy Systems",
      faculty: ["Dr. S. Rao", "Dr. R. Patel"],
      funding: "University",
      department: "Mechanical Engineering",
    },
    {
      id: 3,
      title: "Smart Cities Infrastructure",
      faculty: ["Dr. K. Sharma"],
      funding: "Government",
      department: "Civil Engineering",
    },
    {
      id: 4,
      title: "Quantum Computing Research",
      faculty: ["Dr. L. Nair", "Dr. P. Singh"],
      funding: "Government",
      department: "Physics",
    },
    {
      id: 5,
      title: "Digital Signal Processing",
      faculty: ["Dr. S. Rao"],
      funding: "University",
      department: "Electronics Engineering",
    },
  ];

  return (
    <div className="projects-page">
      <h1>Research Projects</h1>
      <p>Ongoing research projects at the university.</p>

      <div className="projects-container">
        {projects.map((p) => (
          <div className="project-card" key={p.id}>
            <h3>{p.title}</h3>
            <p><strong>Department:</strong> {p.department}</p>
            <p><strong>Faculty:</strong> {p.faculty.join(", ")}</p>
            <p><strong>Funding:</strong> {p.funding}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
