import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaClipboardList,
  FaBook,
  FaCheckCircle,
  FaMoneyBillWave,
  FaBus,
  FaFileAlt,
  FaClock,
  FaCalendarAlt,
  FaBullhorn,
  FaCalendarCheck,
  FaChartBar,
  FaFolder,
  FaAward,
  FaSignOutAlt,
} from "react-icons/fa";
import { MdOutlineEventAvailable } from "react-icons/md";
import Calendar from "react-calendar";
import NavBar from "./NavBar";
import "react-calendar/dist/Calendar.css";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import logo from "../assets/logo.svg";

// Custom Calendar Styles
const calendarStyles = `
  .enhanced-calendar {
    width: 100%;
    border: none;
    background: transparent;
    font-family: inherit;
  }

  .enhanced-calendar .react-calendar__navigation {
    background: linear-gradient(135deg, #5a3ee6 0%, #a51ebd 100%);
    border-radius: 12px 12px 0 0;
    padding: 12px;
    margin-bottom: 0;
  }

  .enhanced-calendar .react-calendar__navigation button {
    color: white;
    font-weight: 600;
    font-size: 14px;
  }

  .enhanced-calendar .react-calendar__navigation button:hover {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 6px;
  }

  .enhanced-calendar .react-calendar__month-view__weekdays {
    background: #f8f9fa;
    border-radius: 0;
    padding: 8px 0;
    font-weight: 600;
    color: #667eea;
    text-transform: uppercase;
    font-size: 12px;
  }

  .enhanced-calendar .react-calendar__month-view__weekdays__weekday {
    padding: 8px;
  }

  .enhanced-calendar .react-calendar__month-view__days {
    padding: 8px;
  }

  .enhanced-calendar .react-calendar__tile {
    border: none;
    border-radius: 8px;
    padding: 6px 0px;
    margin: 4px;
    font-size: 13px;
    transition: all 0.3s ease;
    position: relative;
    background: transparent;
  }

  .enhanced-calendar .react-calendar__tile:hover:not(.react-calendar__month-view__days__day--neighboringMonth) {
    background: #f0f4ff;
    transform: scale(1.05);
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
  }

  .enhanced-calendar .react-calendar__tile--now {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 8px;
    font-weight: bold;
  }

  .enhanced-calendar .react-calendar__tile--active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 8px;
  }

  .enhanced-calendar .react-calendar__month-view__days__day--neighboringMonth {
    color: #ccc;
  }

  .event-dot {
    position: absolute;
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 4px;
    border-radius: 50%;
    display: block;
  }

  .event-dot.exam {
    background: #ef4444;
  }

  .event-dot.holiday {
    background: #10b981;
  }

  .event-dot.event {
    background: #8b5cf6;
  }
`;

// Add styles to document
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = calendarStyles;
  document.head.appendChild(style);
}

/* DATA */
const data = [
  { name: "Mon", attendance: 80 },
  { name: "Tue", attendance: 85 },
  { name: "Wed", attendance: 78 },
  { name: "Thu", attendance: 90 },
  { name: "Fri", attendance: 88 },
  { name: "Sat", attendance: 75 },
];

const colors = ["#3b82f6", "#60a5fa", "#93c5fd", "#2563eb", "#1d4ed8", "#3b82f6"];

/* HERO SLIDER IMAGES */
const heroImages = [
  "../src/assets/image1.jpg",
  "../src/assets/image2.jpg",
  "../src/assets/image3.jpg",
];



const menuItems = [
  { name: "Assignments", icon: <FaClipboardList className="text-blue-500" /> },
  { name: "Syllabus", icon: <FaBook className="text-green-500" /> },
  { name: "Attendance", icon: <FaCheckCircle className="text-purple-500" /> },
  { name: "Fees", icon: <FaMoneyBillWave className="text-yellow-500" /> },
  { name: "Transport", icon: <FaBus className="text-orange-500" /> },
  { name: "Leaves", icon: <FaFileAlt className="text-red-500" /> },
  { name: "Routine", icon: <FaClock className="text-indigo-500" /> },
  { name: "Calendar", icon: <FaCalendarAlt className="text-pink-500" /> },
  { name: "Notices", icon: <FaBullhorn className="text-teal-500" /> },
  { name: "Events", icon: <FaCalendarCheck className="text-cyan-500" /> },
  { name: "Exams", icon: <FaChartBar className="text-lime-500" /> },
  { name: "Documents", icon: <FaFolder className="text-amber-500" /> },
];

const routineCards = [
  {
    subject: "Data Structures",
    teacher: "Ms. Sharma",
    time: "09:00 - 09:45",
    color: "from-sky-500 to-blue-500",
  },
  {
    subject: "DBMS",
    teacher: "Mr. Das",
    time: "10:00 - 10:45",
    color: "from-indigo-500 to-violet-500",
  },
  {
    subject: "Operating System",
    teacher: "Mrs. Iyer",
    time: "11:30 - 12:15",
    color: "from-teal-500 to-cyan-500",
  },
  {
    subject: "Theory of Computation",
    teacher: "Mr. Roy",
    time: "13:00 - 13:45",
    color: "from-purple-500 to-pink-500",
  },
];

const StudentDashboard = ({ onLogout }) => {
   const navigate = useNavigate();
  const [date, setDate] = useState(new Date());
  const [activeRoutineIndex, setActiveRoutineIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoutineIndex((prev) => (prev + 1) % routineCards.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const slider = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(slider);
  }, []);

  const scrollRoutineCard = (index) => {
    setActiveRoutineIndex(index);
  };

 const events = {
  5: { title: "Unit Test", type: "exam" },
  12: { title: "Math Exam", type: "exam" },
  18: { title: "Holiday", type: "holiday" },
  25: { title: "Annual Day", type: "event" },
};
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-3 sm:p-5 pb-2">

      {/* PROFILE */}
      <div className="bg-white rounded-2xl shadow-md p-4 flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            className="w-16 h-16 rounded-full border-2 border-blue-400"
          />
          <div>
            <h2 className="font-semibold">
              {getGreeting()}, <span className="text-blue-600">Gossner Student</span>
            </h2>
            <span className="text-xs bg-green-100 text-green-600 px-2 rounded">
              Active
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleLogout}
            className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            title="Logout"
          >
            <FaSignOutAlt className="text-lg" />
          </button>
          <img src={logo} className="w-14 h-14" />
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="mt-4 lg:grid lg:grid-cols-2 gap-5">

        {/* LEFT */}
        <div>

          {/* HERO SLIDER */}
          <div className="mb-4 bg-white rounded-2xl shadow overflow-hidden">
            <div className="relative w-full h-[160px] sm:h-[200px]">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${heroIndex * 100}%)` }}
              >
                {heroImages.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    className="w-full h-[160px] sm:h-[200px] object-cover flex-shrink-0"
                  />
                ))}
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setHeroIndex(i)}
                    className={`w-2 h-2 rounded-full ${
                      heroIndex === i ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-2 gap-4">
             {/* Attendance */}
            <div className="flex justify-between items-center p-5 rounded-2xl text-white bg-gradient-to-r from-blue-600 to-blue-400 shadow-md">
              <div>
                <p className="text-sm opacity-80">Attendance</p>
                <h2 className="text-3xl font-bold">50%</h2>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <FaChartBar />
              </div>
            </div>

            {/* Pending Fees */}
            <div className="flex justify-between items-center p-5 rounded-2xl text-white bg-gradient-to-r from-red-500 to-red-400 shadow-md">
              <div>
                <p className="text-sm opacity-80">Pending Fees</p>
                <h2 className="text-3xl font-bold">₹16K</h2>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <FaMoneyBillWave />
              </div>
            </div>

            {/* Avg Score */}
            <div className="flex justify-between items-center p-5 rounded-2xl text-white bg-gradient-to-r from-purple-600 to-indigo-400 shadow-md">
              <div>
                <p className="text-sm opacity-80">Avg Score</p>
                <h2 className="text-3xl font-bold">46%</h2>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <FaAward />
              </div>
            </div>

            {/* Exams Coming */}
            <div className="flex justify-between items-center p-5 rounded-2xl text-white bg-gradient-to-r from-yellow-500 to-orange-400 shadow-md">
              <div>
                <p className="text-sm opacity-80">Exams Coming</p>
                <h2 className="text-3xl font-bold">1</h2>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <FaCalendarAlt />
              </div>
            </div>
          </div>

         {/* MENU */}
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-5">
  {menuItems.map((item, i) => (
    <div
     key={i}
onClick={() => {
  const routes = {
    Syllabus: "/syllabus",
    Routine: "/routine",
    Leaves: "/leave",
    Assignments: "/assignment",
    Exams: "/exams",
  };
  

  if (routes[item.name]) {
    navigate(routes[item.name]);
  }
}}
      className="bg-white p-3 rounded-xl shadow flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition"
    >
      {item.icon}
      <p className="text-xs">{item.name}</p>
    </div>
  ))}
</div>

        </div>

        {/* RIGHT */}
        <div className="space-y-5 mt-5 lg:mt-0">

          {/* ROUTINE + CALENDAR */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  {/* ROUTINE */}
  <div className="bg-white p-4 rounded-xl shadow w-full">
    <div className="flex items-center justify-between mb-3 gap-3">
      <h3 className="text-blue-600 font-semibold flex items-center gap-2">
        <FaClock /> Today's Routine
      </h3>
      <span className="text-xs text-gray-500">Swipe cards</span>
    </div>

    {/* FIXED WIDTH CONTAINER */}
    <div className="w-full overflow-hidden rounded-2xl">
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeRoutineIndex * 100}%)` }}
      >
        {routineCards.map((item) => (
          <div key={item.subject} className="min-w-full flex-shrink-0">
            <div
              className={`bg-gradient-to-br ${item.color} text-white p-10 rounded-2xl shadow-lg h-full`}
            >
              <div className="flex justify-between mb-4">
                <div>
                  <p className="text-xs opacity-80">Class</p>
                  <h4 className="font-semibold">{item.subject}</h4>
                </div>
                <FaClock />
              </div>

              <div className="space-y-4">
                <div className="bg-white/10 p-3 rounded">
                  <p className="text-xs opacity-80">Teacher</p>
                  <p className="text-sm">{item.teacher}</p>
                </div>

                <div className="bg-white/10 p-3 rounded">
                  <p className="text-xs opacity-80">Time</p>
                  <p className="text-sm">{item.time}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* DOTS */}
    <div className="flex justify-center gap-2 mt-3">
      {routineCards.map((_, index) => (
        <button
          key={index}
          onClick={() => scrollRoutineCard(index)}
          className={`h-2 w-2 rounded-full ${
            activeRoutineIndex === index ? "bg-blue-600" : "bg-gray-300"
          }`}
        />
      ))}
    </div>

    {/* SCHEDULE OVERVIEW SECTION */}
    <div className="mt-5 pt-5 border-t border-gray-200">
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200">
          <p className="text-xs font-semibold text-blue-700 mb-1">Classes Today</p>
          <p className="text-2xl font-bold text-blue-600">{routineCards.length}</p>
        </div>
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-3 rounded-lg border border-indigo-200">
          <p className="text-xs font-semibold text-indigo-700 mb-1">Current Class</p>
          <p className="text-xs text-indigo-600 font-medium">{routineCards[activeRoutineIndex].subject}</p>
        </div>
      </div>

      {/* ALL CLASSES TIMELINE */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">Today's Schedule</p>
        {routineCards.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 p-2 rounded-lg transition ${
              activeRoutineIndex === idx
                ? "bg-gradient-to-r from-blue-100 to-indigo-100 border-l-4 border-blue-600"
                : "bg-gray-50 hover:bg-gray-100"
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                activeRoutineIndex === idx ? "bg-blue-600" : "bg-gray-400"
              }`}
            ></div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800">{item.subject}</p>
              <p className="text-xs text-gray-600">{item.time} • {item.teacher}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>

   {/* Calendar */}
            <div className="bg-white rounded-xl shadow w-full overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white">
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-lg" />
                  <h3 className="font-bold text-lg">Upcoming Events</h3>
                </div>
                <p className="text-xs text-purple-100 mt-1">Stay updated with important dates</p>
              </div>

              <div className="p-4">
                <Calendar
                  onChange={setDate}
                  value={date}
                  className="enhanced-calendar"
                  tileContent={({ date }) => {
                    const day = date.getDate();
                    if (events[day]) {
                      return (
                        <span className={`event-dot ${events[day].type}`}></span>
                      );
                    }
                  }}
                />
              </div>

              {/* Event Legend and Details */}
              <div className="border-t bg-gradient-to-r from-gray-50 to-gray-100 p-4">
                <p className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Event Types</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-white hover:bg-red-50 transition">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-xs text-gray-700 font-medium">Exam - Unit Test (5th), Math Exam (12th)</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-white hover:bg-green-50 transition">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-700 font-medium">Holiday (18th)</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-white hover:bg-purple-50 transition">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-xs text-gray-700 font-medium">Event - Annual Day (25th)</span>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-white border-t p-4 grid grid-cols-3 gap-3">
                <div className="text-center p-3 rounded-lg bg-gradient-to-br from-red-50 to-red-100 border border-red-200">
                  <p className="text-lg font-bold text-red-600">2</p>
                  <p className="text-xs text-red-700">Exams</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
                  <p className="text-lg font-bold text-green-600">1</p>
                  <p className="text-xs text-green-700">Holiday</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
                  <p className="text-lg font-bold text-purple-600">1</p>
                  <p className="text-xs text-purple-700">Event</p>
                </div>
              </div>
            </div>

</div>

          {/* GRAPH */}
          <div className="bg-white p-4 rounded-xl shadow mb-16">
            <h3 className="text-blue-600 font-semibold mb-3">
              Weekly Attendance
            </h3>

            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data}>
                <XAxis dataKey="name" />
                <Tooltip />
                <Bar dataKey="attendance">
                  {data.map((entry, index) => (
                    <Cell key={index} fill={colors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>

      <NavBar />

    </div>
  );
};

export default StudentDashboard;
