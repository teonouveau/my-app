import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Registration() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    lastName: "",
    firstName: "",
    middleName: "",
    suffix: "",
    dob: "",
    birthPlace: "",
    sex: "",
    civilStatus: "",
    citizenship: "",
    sssNo: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const required = ["lastName", "firstName", "dob", "birthPlace", "sex", "civilStatus", "citizenship"];
    const missing = required.filter((f) => !form[f]);
    if (missing.length > 0) {
      alert("Please complete all required fields.");
      return;
    }
    alert("Applicant Information saved!");
  };

  return (
    <div className="reg-page">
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

      {/* Page Title */}
      <div className="page-title-bar">
        <h2 className="personal-record">PERSONAL RECORD</h2>
      </div>

      {/* Step indicator */}
      <div className="step-indicator">
        <div className="step-pill active">1. Applicant Information</div>
        <div className="step-pill">2. Contact Information</div>
        <div className="step-pill">3. Address Details</div>
        <div className="step-pill">4. Employment</div>
        <div className="step-pill">5. Verification</div>
        <div className="step-pill">6. Confirmation</div>
      </div>

      {/* Form */}
      <div className="reg-card">
        <div className="section-header">
          <span className="section-num">I</span>
          <span className="section-title">APPLICANT INFORMATION</span>
        </div>

        <form onSubmit={handleSubmit}>

          {/* SSS Number */}
          <div className="form-row">
            <div className="form-group full">
              <label>SS Number <span className="optional">(if previously registered)</span></label>
              <input
                type="text"
                name="sssNo"
                placeholder="XX-XXXXXXX-X"
                value={form.sssNo}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Name row */}
          <div className="field-label-row">Name <span className="required">*</span></div>
          <div className="form-row four-col">
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="e.g. Dela Cruz"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="e.g. Juan"
                value={form.firstName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Middle Name</label>
              <input
                type="text"
                name="middleName"
                placeholder="e.g. Santos"
                value={form.middleName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group narrow">
              <label>Suffix</label>
              <select name="suffix" value={form.suffix} onChange={handleChange}>
                <option value="">—</option>
                <option>Jr.</option>
                <option>Sr.</option>
                <option>II</option>
                <option>III</option>
                <option>IV</option>
              </select>
            </div>
          </div>

          {/* Date of Birth & Place of Birth */}
          <div className="form-row two-col">
            <div className="form-group">
              <label>Date of Birth <span className="required">*</span></label>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Place of Birth <span className="required">*</span></label>
              <input
                type="text"
                name="birthPlace"
                placeholder="City / Municipality, Province"
                value={form.birthPlace}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Sex & Civil Status */}
          <div className="form-row two-col">
            <div className="form-group">
              <label>Sex <span className="required">*</span></label>
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="sex"
                    value="Male"
                    checked={form.sex === "Male"}
                    onChange={handleChange}
                  />
                  Male
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="sex"
                    value="Female"
                    checked={form.sex === "Female"}
                    onChange={handleChange}
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="form-group">
              <label>Civil Status <span className="required">*</span></label>
              <div className="radio-group">
                {["Single", "Married", "Widowed", "Separated"].map((s) => (
                  <label className="radio-label" key={s}>
                    <input
                      type="radio"
                      name="civilStatus"
                      value={s}
                      checked={form.civilStatus === s}
                      onChange={handleChange}
                    />
                    {s}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Citizenship */}
          <div className="form-row">
            <div className="form-group half">
              <label>Citizenship <span className="required">*</span></label>
              <select name="citizenship" value={form.citizenship} onChange={handleChange}>
                <option value="">— Select —</option>
                <option>Filipino</option>
                <option>Dual Citizen</option>
                <option>Foreign National</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button type="button" className="btn-back" onClick={() => navigate("/")}>
              ← Back
            </button>
            <button type="submit" className="btn-next">
              Next: Contact Information →
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Registration;
