import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Simple Pages
function Home() {
  return <h2>Welcome to the Home Page</h2>;
}

function Courses() {
  return <h2>Courses Page</h2>;
}

function Contact() {
  return <h2>Contact Us Page</h2>;
}

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", padding: "20px" }}>
        {/* Navigation Bar */}
        <nav
          style={{
            backgroundColor: "#007bff",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <Link
            to="/"
            style={{ color: "white", margin: "10px", textDecoration: "none" }}
          >
            Home
          </Link>
          <Link
            to="/courses"
            style={{ color: "white", margin: "10px", textDecoration: "none" }}
          >
            Courses
          </Link>
          <Link
            to="/contact"
            style={{ color: "white", margin: "10px", textDecoration: "none" }}
          >
            Contact
          </Link>
        </nav>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
