import "./Faculty.css";

function Faculty() {
  // ✅ Inline mock data
  const faculty = [
    { id: 1, name: "Dr. A. Kumar", department: "Computer Science", age: 45, email: "akumar@univ.edu" },
    { id: 2, name: "Dr. S. Rao", department: "Electronics Engineering", age: 50, email: "srao@univ.edu" },
    { id: 3, name: "Dr. R. Patel", department: "Mechanical Engineering", age: 42, email: "rpatel@univ.edu" },
    { id: 4, name: "Dr. K. Sharma", department: "Civil Engineering", age: 47, email: "ksharma@univ.edu" },
    { id: 5, name: "Dr. P. Singh", department: "Mathematics", age: 40, email: "psingh@univ.edu" },
    { id: 6, name: "Dr. L. Nair", department: "Physics", age: 38, email: "lnair@univ.edu" },
  ];

  return (
    <div className="faculty-page">
      <h1>Faculty Members</h1>
      <p>Explore all faculty members and their departments.</p>

      <div className="faculty-container">
        {faculty.map((f) => (
          <div className="faculty-card" key={f.id}>
            <h3>{f.name}</h3>
            <p><strong>Department:</strong> {f.department}</p>
            <p><strong>Age:</strong> {f.age}</p>
            <p><strong>Email:</strong> {f.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Faculty;
