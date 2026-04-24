import React, { useState } from "react";
import NavBar from "./NavBar";
import {
  FaGlobeAmericas,
  FaCalculator,
  FaFlask,
  FaBookOpen,
  FaAtom,
  FaLaptopCode,
  FaClipboardList,
  FaHourglassHalf,
  FaSyncAlt,
  FaCheckCircle,
  FaCalendarAlt,
  FaTrophy,
  FaHistory,
  FaUpload,
} from "react-icons/fa";
import logo from "../assets/logo.svg";

const Assignment = () => {

  const subjectIcons = {
    Website: FaGlobeAmericas,
    Mathematics: FaCalculator,
    Science: FaFlask,
    English: FaBookOpen,
    Physics: FaAtom,
    "Computer Science": FaLaptopCode,
  };

  const subjectColors = {
    Website:            { bg: "bg-blue-100",   icon: "bg-blue-500 text-white" },
    Mathematics:        { bg: "bg-purple-100", icon: "bg-purple-500 text-white" },
    Science:            { bg: "bg-teal-100",   icon: "bg-teal-500 text-white" },
    English:            { bg: "bg-pink-100",   icon: "bg-pink-500 text-white" },
    Physics:            { bg: "bg-orange-100", icon: "bg-orange-500 text-white" },
    "Computer Science": { bg: "bg-indigo-100", icon: "bg-indigo-500 text-white" },
  };

  const assignmentsData = [
    { id: 1, title: "Website Project – Homepage Design", subject: "Website", status: "In Progress", due: "Apr 28, 2025", marks: 10 },
    { id: 2, title: "Linear Equations Assignment", subject: "Mathematics", status: "Pending", due: "Apr 25, 2025", marks: 20 },
    { id: 3, title: "Science Lab Report – Experiment 3", subject: "Science", status: "Not Started", due: "Apr 30, 2025", marks: 15 },
    { id: 4, title: "Essay on Modern Literature", subject: "English", status: "Submitted", due: "May 02, 2025", marks: 10 },
  ];

  const subjects = ["Website", "Mathematics", "Science", "English", "Physics", "Computer Science"];

  const [filter, setFilter] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState(null);

  const filteredAssignments = assignmentsData.filter((a) => {
    return (
      (filter === "All" || a.status === filter) &&
      (!selectedSubject || a.subject === selectedSubject)
    );
  });

  const statusStyle = (status) => {
    switch (status) {
      case "Pending": return "bg-yellow-100 text-yellow-600";
      case "In Progress": return "bg-blue-100 text-blue-600";
      case "Submitted": return "bg-green-100 text-green-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-3 sm:p-5 pb-28 mb-18">

      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow-md p-4 flex justify-between items-center mb-4">
        <div className="flex gap-4 items-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            className="w-14 h-14 rounded-full border-2 border-blue-400"
            alt="profile"
          />
          <div>
            <h2 className="font-semibold text-gray-800">
              {getGreeting()}, <span className="text-blue-600">Ankita</span>
            </h2>
            <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
              Active
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
         
          <img src={logo} className="w-10" alt="logo" />
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
        {[
          { label: "Total", value: assignmentsData.length, color: "from-blue-600 to-blue-400", icon: FaClipboardList },
          { label: "Pending", value: assignmentsData.filter(a => a.status === "Pending").length, color: "from-yellow-500 to-orange-400", icon: FaHourglassHalf },
          { label: "In Progress", value: assignmentsData.filter(a => a.status === "In Progress").length, color: "from-purple-600 to-indigo-400", icon: FaSyncAlt },
          { label: "Submitted", value: assignmentsData.filter(a => a.status === "Submitted").length, color: "from-green-500 to-teal-400", icon: FaCheckCircle },
        ].map((card, i) => (
          <div key={i} className={`flex justify-between items-center p-4 rounded-2xl text-white bg-gradient-to-r ${card.color}`}>
            <div>
              <p className="text-xs">{card.label}</p>
              <h2 className="text-3xl font-bold">{card.value}</h2>
            </div>
            <div className="bg-white/20 p-3 rounded-xl text-lg">
              <card.icon className="text-lg" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* LEFT */}
        <div className="flex-1 flex flex-col gap-5">

          {/* SUBJECT GRID */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {subjects.map((sub, i) => (
              (() => {
                const SubjectIcon = subjectIcons[sub] || FaBookOpen;
                return (
              <div
                key={i}
                onClick={() => setSelectedSubject(sub === selectedSubject ? null : sub)}
                className={`bg-white py-4 px-2 rounded-2xl shadow cursor-pointer flex flex-col items-center gap-2 hover:bg-blue-50
                ${selectedSubject === sub ? "ring-2 ring-blue-400 bg-blue-50" : ""}`}
              >
                <div className={`p-3 rounded-xl ${subjectColors[sub]?.icon}`}>
                  <SubjectIcon size={22} />
                </div>
                <p className="text-[11px] font-semibold text-center text-gray-700">{sub}</p>
              </div>
                );
              })()
            ))}
          </div>

          {/* FILTER */}
          <div className="flex gap-2 flex-wrap">
            {["All", "Pending", "In Progress", "Submitted", "Not Started"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold
                  ${filter === f ? "bg-blue-600 text-white" : "bg-white text-gray-500"}`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* LIST */}
          <div className="flex flex-col gap-3">
            {filteredAssignments.map((a) => (
              (() => {
                const AssignmentIcon = subjectIcons[a.subject] || FaBookOpen;
                return (
              <div key={a.id} className="bg-white px-5 py-4 rounded-2xl shadow-sm flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <div className={`${subjectColors[a.subject]?.bg} p-3 rounded-xl text-xl`}>
                    <AssignmentIcon className="text-lg text-gray-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">{a.title}</h4>
                    <p className="text-xs text-gray-400">{a.subject}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1.5">
                      <FaCalendarAlt className="text-[11px]" /> {a.due}
                      <span>•</span>
                      <FaTrophy className="text-[11px]" /> {a.marks} Marks
                    </p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${statusStyle(a.status)}`}>
                  {a.status}
                </span>
              </div>
                );
              })()
            ))}
          </div>

        </div>

        {/* RIGHT */}
        <div className="w-full lg:w-80 flex flex-col gap-5">

         {/* UPCOMING DEADLINES */}
<div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100">
  
  {/* HEADER */}
  <div className="flex justify-between items-center mb-4">
    <h3 className="font-semibold text-gray-800 text-[15px]">
      Upcoming Deadlines
    </h3>
    <span className="text-blue-600 text-xs font-semibold cursor-pointer hover:underline">
      View All
    </span>
  </div>

  {/* LIST */}
  <div className="flex flex-col">
    {[
      {
        date: "25",
        month: "APR",
        title: "Linear Equations",
        sub: "Mathematics",
        tag: "2 days left",
        tagColor: "bg-red-100 text-red-600",
      },
      {
        date: "28",
        month: "APR",
        title: "Website Project",
        sub: "Website",
        tag: "5 days left",
        tagColor: "bg-orange-100 text-orange-600",
      },
      {
        date: "30",
        month: "APR",
        title: "Science Lab",
        sub: "Science",
        tag: "7 days left",
        tagColor: "bg-yellow-100 text-yellow-600",
      },
      {
        date: "02",
        month: "MAY",
        title: "Essay",
        sub: "English",
        tag: "9 days left",
        tagColor: "bg-green-100 text-green-600",
      },
    ].map((d, i) => (
      <div
        key={i}
        className="flex items-center justify-between py-3 border-b last:border-none"
      >
        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">
          
          {/* DATE BOX */}
          <div className="w-12 h-12 flex flex-col items-center justify-center rounded-xl bg-blue-50 border border-blue-200">
            <span className="text-[10px] font-bold text-blue-500 leading-none">
              {d.month}
            </span>
            <span className="text-lg font-extrab-bold text-blue-700 leading-tight">
              {d.date}
            </span>
          </div>

          {/* TEXT */}
          <div>
            <p className="text-sm font-semibold text-gray-800 leading-tight">
              {d.title}
            </p>
            <p className="text-xs text-gray-400">
              {d.sub}
            </p>
          </div>
        </div>

        {/* RIGHT TAG */}
        <span
          className={`text-[11px] px-3 py-1 rounded-full font-semibold ${d.tagColor}`}
        >
          {d.tag}
        </span>
      </div>
    ))}
  </div>
</div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <h3 className="font-bold mb-4 text-sm">Quick Actions</h3>
            <button className="w-full mb-3 p-3 rounded-xl text-white bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center gap-2">
              <FaHistory /> View Submission History
            </button>
            <button className="w-full p-3 rounded-xl text-white bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center gap-2">
              <FaUpload /> Submit Assignment
            </button>
          </div>

        </div>
      </div>

      {/* NAVBAR */}
      <NavBar />
    </div>
  );
};

export default Assignment;