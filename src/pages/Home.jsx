import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <div className="sss-header">
        <p>Republic of the Philippines</p>
        <h1>SOCIAL SECURITY SYSTEM</h1>
      </div>

      <div className="page-title-bar">PERSONAL RECORD</div>

      <div className="home-page">
        <h2>Follow the registration process below:</h2>

        <ol>
          <li>Applicant Information</li>
          <li>Contact Information</li>
          <li>Address Details</li>
          <li>Employment Information</li>
          <li>Verification</li>
          <li>Confirmation</li>
        </ol>

        <button className="btn-start" onClick={() => navigate("/register")}>
          Start Registration
        </button>
      </div>
    </>
  );
}

export default Home;
