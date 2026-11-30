import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <p className="agency">Republic of the Philippines</p>
      <h1>SOCIAL SECURITY SYSTEM</h1>
      <div className="record-title">Personal Record</div>

      <p>Follow the registration process below:</p>

      <ol>
        <li>Applicant Information</li>
        <li>Contact Information</li>
        <li>Address Details</li>
        <li>Employment Information</li>
        <li>Verification</li>
        <li>Confirmation</li>
      </ol>

      <button className="btn-primary" onClick={() => navigate("/register")}>
        Start Registration
      </button>
    </div>
  );
}

export default Home;
