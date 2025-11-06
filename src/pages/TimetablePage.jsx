import React from "react";
import TimetableForm from "../components/TimetableForm";
import TimetableView from "../components/TimetableView";

const TimetablePage = ({ timetable, facultyList, addTimetableEntry, deleteTimetableEntry }) => {
  return (
    <div className="page">
      <TimetableForm
        facultyList={facultyList}
        addTimetableEntry={addTimetableEntry}
      />
      <TimetableView timetable={timetable} deleteTimetableEntry={deleteTimetableEntry} />
    </div>
  );
};

export default TimetablePage;
