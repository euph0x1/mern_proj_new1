import React from "react";
import FacultyForm from "../components/FacultyForm";
import WorkloadSummary from "../components/WorkloadSummary";

const FacultyList = ({ facultyList, addFaculty, deleteFaculty }) => {
  return (
    <div className="page">
      <FacultyForm addFaculty={addFaculty} />
      <WorkloadSummary facultyList={facultyList} deleteFaculty={deleteFaculty} />
    </div>
  );
};

export default FacultyList;
