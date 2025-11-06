import React from "react";

const TimetableView = ({ timetable, deleteTimetableEntry }) => {
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this timetable entry?")) {
      deleteTimetableEntry(id);
    }
  };

  return (
    <div className="timetable-view">
      <h3>Timetable Overview</h3>
      {timetable.length === 0 ? (
        <p>No timetable entries added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Faculty</th>
              <th>Subject</th>
              <th>Day</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((entry) => (
              <tr key={entry._id}>
                <td>{entry.faculty}</td>
                <td>{entry.subject}</td>
                <td>{entry.day}</td>
                <td>{entry.time}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(entry._id)}
                    title="Delete entry"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TimetableView;
