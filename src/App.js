import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import FacultyList from "./pages/FacultyList";
import TimetablePage from "./pages/TimetablePage";
import { facultyAPI, timetableAPI } from "./utils/api";

function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [facultyList, setFacultyList] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from API on mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [facultyData, timetableData] = await Promise.all([
        facultyAPI.getAll(),
        timetableAPI.getAll(),
      ]);
      setFacultyList(facultyData);
      setTimetable(timetableData);
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Failed to fetch data. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  // Add faculty
  const addFaculty = async (faculty) => {
    try {
      const newFaculty = await facultyAPI.create(faculty);
      setFacultyList([...facultyList, newFaculty]);
    } catch (error) {
      console.error("Error adding faculty:", error);
      alert("Failed to add faculty. Please try again.");
    }
  };

  // Delete faculty
  const deleteFaculty = async (id) => {
    try {
      await facultyAPI.delete(id);
      setFacultyList(facultyList.filter((f) => f._id !== id));
    } catch (error) {
      console.error("Error deleting faculty:", error);
      alert("Failed to delete faculty. Please try again.");
    }
  };

  // Add timetable entry
  const addTimetableEntry = async (entry) => {
    try {
      const newEntry = await timetableAPI.create(entry);
      setTimetable([...timetable, newEntry]);
    } catch (error) {
      console.error("Error adding timetable entry:", error);
      alert("Failed to add timetable entry. Please try again.");
    }
  };

  // Delete timetable entry
  const deleteTimetableEntry = async (id) => {
    try {
      await timetableAPI.delete(id);
      setTimetable(timetable.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Error deleting timetable entry:", error);
      alert("Failed to delete timetable entry. Please try again.");
    }
  };

  const renderPage = () => {
    if (loading) {
      return (
        <div className="page">
          <p>Loading...</p>
        </div>
      );
    }

    switch (currentPage) {
      case "Faculty":
        return (
          <FacultyList
            facultyList={facultyList}
            addFaculty={addFaculty}
            deleteFaculty={deleteFaculty}
          />
        );
      case "Timetable":
        return (
          <TimetablePage
            timetable={timetable}
            facultyList={facultyList}
            addTimetableEntry={addTimetableEntry}
            deleteTimetableEntry={deleteTimetableEntry}
          />
        );
      default:
        return <Home />;
    }
  };

  return (
    <div className="app-container">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;
