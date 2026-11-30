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
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Applicant Information saved!");
  };

  return (
    <div className="reg-wrapper">
      <div className="reg-card">

        {/* Header */}
        <p className="republic">REPUBLIC OF THE PHILIPPINES</p>
        <h1 className="sss-name">SOCIAL SECURITY SYSTEM</h1>
        <h2 className="personal-record">PERSONAL RECORD</h2>

        {/* Section Title */}
        <div className="section-title">I. APPLICANT INFORMATION</div>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="form-row">
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="lastName" value={form.lastName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="firstName" value={form.firstName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Middle Name</label>
              <input type="text" name="middleName" value={form.middleName} onChange={handleChange} />
            </div>
            <div className="form-group suffix-group">
              <label>Suffix</label>
              <select name="suffix" value={form.suffix} onChange={handleChange}>
                <option value="">—</option>
                <option>Jr.</option>
                <option>Sr.</option>
                <option>II</option>
                <option>III</option>
              </select>
            </div>
          </div>

          {/* DOB & Birth Place */}
          <div className="form-row">
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="dob" value={form.dob} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Place of Birth</label>
              <input type="text" name="birthPlace" value={form.birthPlace} onChange={handleChange} />
            </div>
          </div>

          {/* Sex & Civil Status */}
          <div className="form-row">
            <div className="form-group">
              <label>Sex</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="sex" value="Male" checked={form.sex === "Male"} onChange={handleChange} />
                  Male
                </label>
                <label className="radio-label">
                  <input type="radio" name="sex" value="Female" checked={form.sex === "Female"} onChange={handleChange} />
                  Female
                </label>
              </div>
            </div>
            <div className="form-group">
              <label>Civil Status</label>
              <div className="radio-group">
                {["Single", "Married", "Widowed", "Separated"].map((s) => (
                  <label className="radio-label" key={s}>
                    <input type="radio" name="civilStatus" value={s} checked={form.civilStatus === s} onChange={handleChange} />
                    {s}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Citizenship */}
          <div className="form-row">
            <div className="form-group">
              <label>Citizenship</label>
              <select name="citizenship" value={form.citizenship} onChange={handleChange}>
                <option value="">— Select —</option>
                <option>Filipino</option>
                <option>Dual Citizen</option>
                <option>Foreign National</option>
              </select>
            </div>
            <div className="form-group" />
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="button" className="btn-back" onClick={() => navigate("/")}>← Back</button>
            <button type="submit" className="btn-next">Next →</button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Registration;
