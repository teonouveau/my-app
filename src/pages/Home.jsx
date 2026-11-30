import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Header */}
      <div className="sss-header">
        <div className="sss-logo">
          <div className="logo-circle">SSS</div>
        </div>
        <div className="sss-header-text">
          <p className="republic">Republic of the Philippines</p>
          <h1 className="sss-title">SOCIAL SECURITY SYSTEM</h1>
        </div>
      </div>

      {/* Title */}
      <div className="page-title-bar">
        <h2 className="personal-record">PERSONAL RECORD</h2>
      </div>

      {/* Instructions */}
      <div className="instructions-box">
        <p className="instructions-label">Registration Process</p>
        <p className="instructions-sub">
          Please complete all six (6) steps to finish your SSS registration.
        </p>

        <ol className="steps-list">
          <li>
            <span className="step-num">1</span>
            <div className="step-info">
              <span className="step-name">Applicant Information</span>
              <span className="step-desc">Personal details and identification</span>
            </div>
          </li>
          <li>
            <span className="step-num">2</span>
            <div className="step-info">
              <span className="step-name">Contact Information</span>
              <span className="step-desc">Phone number and email address</span>
            </div>
          </li>
          <li>
            <span className="step-num">3</span>
            <div className="step-info">
              <span className="step-name">Address Details</span>
              <span className="step-desc">Residential and permanent address</span>
            </div>
          </li>
          <li>
            <span className="step-num">4</span>
            <div className="step-info">
              <span className="step-name">Employment Information</span>
              <span className="step-desc">Employer and job details</span>
            </div>
          </li>
          <li>
            <span className="step-num">5</span>
            <div className="step-info">
              <span className="step-name">Verification</span>
              <span className="step-desc">Review submitted information</span>
            </div>
          </li>
          <li>
            <span className="step-num">6</span>
            <div className="step-info">
              <span className="step-name">Confirmation</span>
              <span className="step-desc">Submit and receive your SSS number</span>
            </div>
          </li>
        </ol>

        <button className="btn-start" onClick={() => navigate("/register")}>
          Start Registration
        </button>
      </div>
    </div>
  );
}

export default Home;
