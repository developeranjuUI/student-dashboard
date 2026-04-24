import React from "react";
import { FaClock, FaGraduationCap } from "react-icons/fa";
import NavBar from "./NavBar";

const weeklyRoutine = {
  Monday: [
    { time: "09:00 - 10:00", subject: "Data Structures", teacher: "Ms. Sharma" },
    { time: "10:00 - 11:00", subject: "DBMS", teacher: "Mr. Das" },
    { time: "11:00 - 12:00", subject: "Operating System", teacher: "Mrs. Iyer" },
  ],
  Tuesday: [
    { time: "09:00 - 10:00", subject: "DBMS", teacher: "Mr. Das" },
    { time: "10:00 - 11:00", subject: "Data Structures", teacher: "Ms. Sharma" },
    { time: "11:00 - 12:00", subject: "Theory of Computation", teacher: "Mr. Roy" },
  ],
  Wednesday: [
    { time: "09:00 - 10:00", subject: "Operating System", teacher: "Mrs. Iyer" },
    { time: "10:00 - 11:00", subject: "Theory of Computation", teacher: "Mr. Roy" },
    { time: "11:00 - 12:00", subject: "Data Structures", teacher: "Ms. Sharma" },
  ],
  Thursday: [
    { time: "09:00 - 10:00", subject: "Theory of Computation", teacher: "Mr. Roy" },
    { time: "10:00 - 11:00", subject: "DBMS", teacher: "Mr. Das" },
    { time: "11:00 - 12:00", subject: "Operating System", teacher: "Mrs. Iyer" },
  ],
  Friday: [
    { time: "09:00 - 10:00", subject: "Data Structures", teacher: "Ms. Sharma" },
    { time: "10:00 - 11:00", subject: "Operating System", teacher: "Mrs. Iyer" },
    { time: "11:00 - 12:00", subject: "DBMS", teacher: "Mr. Das" },
  ],
  Saturday: [
    { time: "09:00 - 10:00", subject: "Theory of Computation", teacher: "Mr. Roy" },
    { time: "10:00 - 11:00", subject: "Data Structures", teacher: "Ms. Sharma" },
  ],
};

const RoutinePage = () => {
  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] font-sans text-slate-900 overflow-y-auto">
      <div className="max-w-7xl mx-auto p-4 sm:p-8 pb-44">
        {/* ================= HEADER ================= */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Routine <span className="text-blue-600">Schedule</span>
          </h1>
          <div className="flex items-center gap-2 mt-1 text-slate-500">
            <FaGraduationCap />
            <p className="text-sm font-medium">B.Tech CSE — Semester 5</p>
          </div>
        </div>

        {/* ================= WEEKLY ROUTINE ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(weeklyRoutine).map(([day, classes], index) => {
            const colors = ["bg-blue-50 border-blue-200", "bg-green-50 border-green-200", "bg-purple-50 border-purple-200", "bg-yellow-50 border-yellow-200", "bg-pink-50 border-pink-200", "bg-indigo-50 border-indigo-200"];
            return (
              <div key={day} className={`border shadow-sm rounded-2xl p-4 hover:shadow-md transition-shadow ${colors[index % colors.length]}`}>
                <h3 className="text-lg font-bold text-blue-600 mb-3">{day}</h3>
                <div className="space-y-2">
                  {classes.map((cls, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-white border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                      <div>
                        <p className="font-medium text-slate-800 text-sm">{cls.subject}</p>
                        <p className="text-xs text-slate-500">{cls.teacher}</p>
                      </div>
                      <p className="text-xs font-medium text-slate-600">{cls.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <NavBar />
    </div>
  );
};

export default RoutinePage;