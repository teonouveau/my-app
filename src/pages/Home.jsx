import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">
      <div className="home-card">

        {/* Header */}
        <p className="republic">REPUBLIC OF THE PHILIPPINES</p>
        <h1 className="sss-name">SOCIAL SECURITY SYSTEM</h1>

        {/* Title */}
        <h2 className="personal-record">PERSONAL RECORD</h2>

        {/* Instructions */}
        <p className="instructions">Follow the registration process below:</p>

        {/* Steps */}
        <ol className="steps-list">
          <li><span className="step-num">1</span> Applicant Information</li>
          <li><span className="step-num">2</span> Contact Information</li>
          <li><span className="step-num">3</span> Address Details</li>
          <li><span className="step-num">4</span> Employment Information</li>
          <li><span className="step-num">5</span> Verification</li>
          <li><span className="step-num">6</span> Confirmation</li>
        </ol>

        {/* Button */}
        <button className="btn-start" onClick={() => navigate("/register")}>
          Start Registration
        </button>

      </div>
    </div>
  );
}

export default Home;
