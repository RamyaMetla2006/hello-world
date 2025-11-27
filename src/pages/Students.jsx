import "./Students.css";

function Students() {
  // ✅ Inline mock data
  const students = [
    { id: 1, name: "Alice Johnson", department: "Computer Science", year: "2nd Year", email: "alice@univ.edu" },
    { id: 2, name: "Bob Smith", department: "Mechanical Engineering", year: "3rd Year", email: "bob@univ.edu" },
    { id: 3, name: "Charlie Lee", department: "Electronics Engineering", year: "1st Year", email: "charlie@univ.edu" },
    { id: 4, name: "Diana Patel", department: "Civil Engineering", year: "4th Year", email: "diana@univ.edu" },
    { id: 5, name: "Ethan Brown", department: "Mathematics", year: "2nd Year", email: "ethan@univ.edu" },
    { id: 6, name: "Fiona Nair", department: "Physics", year: "3rd Year", email: "fiona@univ.edu" },
  ];

  return (
    <div className="students-page">
      <h1>Students</h1>
      <p>All students enrolled in the university.</p>

      <div className="students-container">
        {students.map((s) => (
          <div className="student-card" key={s.id}>
            <h3>{s.name}</h3>
            <p><strong>Department:</strong> {s.department}</p>
            <p><strong>Year:</strong> {s.year}</p>
            <p><strong>Email:</strong> {s.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;
