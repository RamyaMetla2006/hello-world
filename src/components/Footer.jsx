import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>University</h3>
          <p>🎓 University Management System</p>
          <p>Empowering students and faculty since 1990.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/departments">Departments</a></li>
            <li><a href="/students">Students</a></li>
            <li><a href="/faculty">Faculty</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/projects">Projects</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: info@university.edu</p>
          <p>Phone: +1 234 567 890</p>
          <p>Address: 123 University Ave, City, Country</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} University. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
