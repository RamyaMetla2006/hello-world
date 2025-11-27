import "./Departments.css";

function Departments() {
  // ✅ Inline mock data
  const departments = [
    { id: 1, name: "Computer Science", hod: "Dr. A. Kumar", phone: "101" },
    { id: 2, name: "Electronics Engineering", hod: "Dr. S. Rao", phone: "102" },
    { id: 3, name: "Mechanical Engineering", hod: "Dr. R. Patel", phone: "103" },
    { id: 4, name: "Civil Engineering", hod: "Dr. K. Sharma", phone: "104" },
    { id: 5, name: "Mathematics", hod: "Dr. P. Singh", phone: "105" },
    { id: 6, name: "Physics", hod: "Dr. L. Nair", phone: "106" },
  ];

  return (
    <div className="departments-page">
      <h1>University Departments</h1>
      <p>Explore all departments along with their Head of Department and contact info.</p>

      <div className="departments-container">
        {departments.map((dept) => (
          <div className="department-card" key={dept.id}>
            <h3>{dept.name}</h3>
            <p><strong>Head:</strong> {dept.hod}</p>
            <p><strong>Phone:</strong> {dept.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Departments;
