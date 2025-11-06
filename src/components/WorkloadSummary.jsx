import React from "react";

const WorkloadSummary = ({ facultyList, deleteFaculty }) => {
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this faculty member?")) {
      deleteFaculty(id);
    }
  };

  return (
    <div className="summary">
      <h3>Faculty Workload Summary</h3>
      {facultyList.length === 0 ? (
        <p>No faculty added yet.</p>
      ) : (
        <ul>
          {facultyList.map((f) => (
            <li key={f._id}>
              <strong>{f.name}</strong> ({f.department}) – {f.workload} hrs/week
              <button
                className="delete-btn"
                onClick={() => handleDelete(f._id)}
                title="Delete faculty"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WorkloadSummary;
