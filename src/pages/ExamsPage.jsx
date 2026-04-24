import React, { useState } from "react";
import { 
  FaGraduationCap, 
  FaBook, 
  FaClock, 
  FaPlayCircle, 
  FaCheckCircle,
  FaCalendarAlt,
  FaChartBar,
  FaTrophy,
  FaDownload   // ✅ ADDED
} from "react-icons/fa";
import { MdAssignment } from "react-icons/md";
import NavBar from "./NavBar";
import jsPDF from "jspdf"; // ✅ ADDED

const examTypes = ["Class Test", "Internal Exam", "Practical"];

const examData = {
  "Class Test": [
    { subject: "Data Structures", date: "May 10", marks: 20 },
    { subject: "DBMS", date: "May 12", marks: 20 },
  ],
  "Internal Exam": [
    { subject: "Operating System", date: "May 20", marks: 50 },
    { subject: "Theory of Computation", date: "May 22", marks: 50 },
  ],
  Practical: [
    { subject: "OS Lab", date: "May 25", marks: 30 },
    { subject: "DBMS Lab", date: "May 27", marks: 30 },
  ],
};

const ExamsPage = () => {
  const [selectedType, setSelectedType] = useState("Class Test");

  // ✅ DOWNLOAD FUNCTION ADDED
 const handleDownloadSchedule = () => {
  const doc = new jsPDF();

  // ===== HEADER =====
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("GOSSNER COLLEGE, RANCHI", 105, 15, null, null, "center");

  doc.setFontSize(14);
  doc.setFont("helvetica", "normal");
  doc.text("Examination Admit Card", 105, 22, null, null, "center");

  // ===== STUDENT INFO =====
  doc.setFontSize(11);
  doc.text("Name: Gossner Student", 20, 35);
  doc.text("Course: B.Tech CSE", 20, 42);
  doc.text("Semester: 5", 20, 49);
  doc.text(`Exam Type: ${selectedType}`, 20, 56);

  // ===== TABLE HEADER =====
  let startY = 70;

  doc.setFont("helvetica", "bold");
  doc.text("S.No", 20, startY);
  doc.text("Subject", 35, startY);
  doc.text("Date", 110, startY);
  doc.text("Time", 140, startY);
  doc.text("Marks", 170, startY);

  // Line
  doc.line(20, startY + 2, 190, startY + 2);

  // ===== TABLE DATA =====
  doc.setFont("helvetica", "normal");

  let y = startY + 10;

  examData[selectedType].forEach((exam, index) => {
    doc.text(`${index + 1}`, 20, y);
    doc.text(exam.subject, 35, y);
    doc.text(exam.date, 110, y);
    doc.text("10:00 AM", 140, y);
    doc.text(`${exam.marks}`, 170, y);

    y += 10;
  });

  // ===== FOOTER =====
  y += 20;

  doc.text("Student Signature: ____________________", 20, y);
  doc.text("Authority Signature: ____________________", 110, y);

  // ===== SAVE =====
  doc.save(`${selectedType}_Admit_Card.pdf`);
};

  const stats = [
    {
      title: "Upcoming Exams",
      value: 4,
      color: "from-blue-600 to-blue-400",
      icon: <FaCalendarAlt />,
    },
    {
      title: "Completed Exams",
      value: 6,
      color: "from-red-500 to-rose-400",
      icon: <FaCheckCircle />,
    },
    {
      title: "Total Exams",
      value: 10,
      color: "from-purple-600 to-indigo-400",
      icon: <FaChartBar />,
    },
    {
      title: "Performance",
      value: "82%",
      color: "from-orange-500 to-yellow-400",
      icon: <FaTrophy />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8 pb-28 mb-16">

      {/* ================= HEADER ================= */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Exam <span className="text-blue-600">Hub</span>
        </h1>
        <div className="flex items-center gap-2 mt-1 text-slate-500">
          <FaGraduationCap />
          <p className="text-sm font-medium">B.Tech CSE — Semester 5</p>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) => (
         <div
            key={i}
            className={`group relative flex justify-between items-center p-4 rounded-2xl text-white bg-gradient-to-r ${s.color} shadow-md
             transition-all duration-300 ease-out
             min-h-[90px]

            hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/30
            active:scale-[0.97] active:translate-y-[2px] active:shadow-md`}
            >
            <div className="flex flex-col justify-between h-full">
                <p className="text-xs opacity-80">{s.title}</p>
                <h2 className="text-2xl font-bold">{s.value}</h2>
                </div>

            <div className="bg-white/20 p-3 rounded-xl text-xl flex items-center justify-center
                transition-all duration-300
                group-hover:bg-white/30
                group-hover:scale-110
                group-hover:shadow-lg group-hover:shadow-white/40
                active:scale-95">
                {s.icon}
                </div>
          </div>
        ))}
      </div>

      {/* ================= EXAM TYPES ================= */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-800 mb-3">Exams</h2>

        <div className="grid grid-cols-3 gap-3">
          {examTypes.map((type) => (
            <div
              key={type}
              onClick={() => setSelectedType(type)}
              className={`cursor-pointer p-4 rounded-2xl text-center font-semibold shadow transition
                ${selectedType === type
                  ? "bg-blue-600 text-white"
                  : "bg-white hover:bg-blue-50 text-gray-700"}
              `}
            >
              {type}
            </div>
          ))}
        </div>
      </div>

      {/* ================= SUBJECTS ================= */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-800 mb-3">
          {selectedType} Subjects
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {examData[selectedType].map((exam, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-2xl shadow flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-slate-800">{exam.subject}</p>
                <p className="text-xs text-gray-400">📅 {exam.date}</p>
              </div>
              <span className="text-sm font-bold text-blue-600">
                {exam.marks} Marks
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= ASSESSMENT + DETAILS ================= */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* LEFT: MY ASSESSMENT */}
        {selectedType === "Class Test" && (
          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
            
            <div className="flex items-center gap-2 mb-4">
              <MdAssignment className="text-blue-600 text-xl" />
              <h2 className="text-lg font-bold text-slate-800">
                My Assessment
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {examData["Class Test"].map((test, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-4 rounded-xl border hover:bg-blue-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <FaBook className="text-blue-600" />
                    </div>

                    <div>
                      <p className="font-semibold text-slate-800">{test.subject}</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        <FaClock /> {test.date}
                      </p>
                    </div>
                  </div>

                  <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    <FaPlayCircle />
                    Start
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RIGHT: EXAM DETAILS */}
        <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
          
          {/* HEADER + DOWNLOAD BUTTON */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-green-600 text-xl" />
              <h2 className="text-lg font-bold text-slate-800">
                Exam Schedule
              </h2>
            </div>

            <button
              onClick={handleDownloadSchedule}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold 
              bg-gradient-to-r from-blue-600 to-indigo-500 text-white 
              rounded-lg hover:opacity-90 transition"
            >
              <FaDownload />
              Download
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {examData[selectedType].map((exam, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center p-4 rounded-xl border hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <FaBook className="text-green-600" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {exam.subject}
                    </p>
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                      <FaClock /> {exam.date} • 10:00 AM
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-bold text-blue-600">
                    {exam.marks} Marks
                  </p>
                  <p className="text-xs text-gray-400">Duration: 2 hrs</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* NAVBAR */}
      <NavBar />
    </div>
  );
};

export default ExamsPage;