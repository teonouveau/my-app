import { useState } from "react";
import "../App.css";

function Registration() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const submitForm = (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !email) {
      alert("Please complete all fields");
      return;
    }

    alert("Registration Successful!");
  };

  return (
    <div className="registration-page">
      <div className="form-card">
        <h1>Applicant Information</h1>

        <form onSubmit={submitForm}>
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              placeholder="Enter first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              placeholder="Enter last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary">
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
}

export default Registration;
