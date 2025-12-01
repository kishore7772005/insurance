import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const ClaimPage = () => {
  const [claimData, setClaimData] = useState({
    policyNumber: "",
    claimType: "",
    description: "",
  });

  const [submittedClaims, setSubmittedClaims] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setClaimData({ ...claimData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!claimData.policyNumber || !claimData.claimType || !claimData.description) {
      alert("Please fill all fields before submitting.");
      return;
    }

    const newClaim = {
      id: submittedClaims.length + 1,
      ...claimData,
      status: "Under Review",
      date: new Date().toLocaleDateString(),
    };

    setSubmittedClaims([newClaim, ...submittedClaims]);
    setClaimData({ policyNumber: "", claimType: "", description: "" });
  };

  const updateClaimStatus = (id, newStatus) => {
    setSubmittedClaims((prev) =>
      prev.map((claim) => (claim.id === id ? { ...claim, status: newStatus } : claim))
    );
  };

  const filteredClaims =
    statusFilter === "All"
      ? submittedClaims
      : submittedClaims.filter((claim) => claim.status === statusFilter);

  return (
    <div className="bg-white py-5">
      <div className="container">
        {/* Header Section */}
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold text-primary mb-3">Claim Portal</h2>
          <p className="text-secondary">
            Submit and track your insurance claims with real-time status updates.
          </p>
        </div>

        {/* Claim Form */}
        <div
          className="card shadow-lg border-0 rounded-4 mx-auto mb-5"
          style={{ maxWidth: "750px" }}
          data-aos="fade-up"
        >
          <div className="card-body p-4">
            <h5 className="fw-semibold mb-3 text-primary">Submit a New Claim</h5>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Policy Number</label>
                  <input
                    type="text"
                    name="policyNumber"
                    className="form-control form-control-lg"
                    value={claimData.policyNumber}
                    onChange={handleChange}
                    placeholder="Enter Policy Number"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Claim Type</label>
                  <select
                    name="claimType"
                    className="form-select form-select-lg"
                    value={claimData.claimType}
                    onChange={handleChange}
                  >
                    <option value="">Select Type</option>
                    <option value="Health">Health Claim</option>
                    <option value="Accident">Accident Claim</option>
                    <option value="Hospitalization">Hospitalization</option>
                    <option value="Critical Illness">Critical Illness</option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Claim Description</label>
                  <textarea
                    name="description"
                    className="form-control form-control-lg"
                    rows="4"
                    value={claimData.description}
                    onChange={handleChange}
                    placeholder="Describe your claim..."
                  ></textarea>
                </div>
              </div>

              <div className="text-center mt-4">
                <button className="btn btn-primary px-5 py-2 fw-semibold" type="submit">
                  Submit Claim
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Claim Status Filter */}
        {submittedClaims.length > 0 && (
          <div className="text-center mb-4" data-aos="fade-up">
            <h5 className="fw-semibold text-primary">Track Your Claim Status</h5>
            <select
              className="form-select w-auto mx-auto mt-3"
              style={{ minWidth: "200px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Claims</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        )}

        {/* Claims List */}
        <div className="row g-4" data-aos="fade-up">
          {filteredClaims.length > 0 ? (
            filteredClaims.map((claim) => (
              <div className="col-lg-6 col-md-12" key={claim.id}>
                <div
                  className="card shadow-sm border-0 rounded-4 h-100 bg-white"
                  style={{ transition: "transform 0.3s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <div className="card-body p-4">
                    <h6 className="fw-bold text-primary mb-1">
                      Claim #{claim.id} — {claim.claimType}
                    </h6>
                    <p className="text-muted small mb-2">
                      <strong>Policy No:</strong> {claim.policyNumber}
                    </p>
                    <p className="text-secondary small mb-2">
                      {claim.description}
                    </p>
                    <p className="text-muted small mb-2">
                      <strong>Date:</strong> {claim.date}
                    </p>
                    <p className="mb-2">
                      <strong>Status:</strong>{" "}
                      <span
                        className={`badge ${
                          claim.status === "Approved"
                            ? "bg-success"
                            : claim.status === "Rejected"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {claim.status}
                      </span>
                    </p>

                    <div className="d-flex justify-content-start gap-2 mt-3">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => updateClaimStatus(claim.id, "Approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => updateClaimStatus(claim.id, "Rejected")}
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted">No claims submitted yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClaimPage;
