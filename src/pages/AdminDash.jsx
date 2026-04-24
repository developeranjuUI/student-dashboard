import React, { useEffect, useState } from 'react';
import {
  FaHome,
  FaBell,
  FaUserCircle,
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
} from 'react-icons/fa';
import { MdOutlineEventAvailable } from 'react-icons/md';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import logo from '../assets/logo.svg';
import NavBar from './NavBar';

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

const heroImages = [
  "../src/assets/image1.jpg",
  "../src/assets/image2.jpg",
  "../src/assets/image3.jpg",
];

// const menuItems = [
//   { name: "Assignments", icon: <FaClipboardList className="text-blue-500" /> },
//   { name: "Syllabus", icon: <FaBook className="text-green-500" /> },
//   { name: "Attendance", icon: <FaCheckCircle className="text-purple-500" /> },
//   { name: "Fees", icon: <FaMoneyBillWave className="text-yellow-500" /> },
//   { name: "Teacher List", icon: <FaFolder className="text-amber-500" /> },
//   { name: "Student List", icon: <FaFolder className="text-amber-500" /> },
//   { name: "Transport", icon: <FaBus className="text-orange-500" /> },
//   { name: "Leaves", icon: <FaFileAlt className="text-red-500" /> },
//   { name: "Routine", icon: <FaClock className="text-indigo-500" /> },
//   { name: "Calendar", icon: <FaCalendarAlt className="text-pink-500" /> },
//   { name: "Notices", icon: <FaBullhorn className="text-teal-500" /> },
//   { name: "Events", icon: <FaCalendarCheck className="text-cyan-500" /> },
//   { name: "Exam Marks", icon: <FaChartBar className="text-lime-500" /> },
//   { name: "Documents", icon: <FaFolder className="text-amber-500" /> },

// ];

const data = [
  { name: 'Mon', attendance: 80 },
  { name: 'Tue', attendance: 85 },
  { name: 'Wed', attendance: 78 },
  { name: 'Thu', attendance: 90 },
  { name: 'Fri', attendance: 88 },
  { name: 'Sat', attendance: 75 },
];

const colors = [
  '#3b82f6',
  '#60a5fa',
  '#93c5fd',
  '#2563eb',
  '#1d4ed8',
  '#3b82f6',
];

const AdminDash = ({ onNavigate, onLogout }) => {
  const menuItems = [
    {
      name: 'Assignments',
      icon: <FaClipboardList className="text-blue-500" />,
    },
    { name: 'Syllabus', icon: <FaBook className="text-green-500" /> },
    {
      name: 'Attendance',
      icon: <FaCheckCircle className="text-purple-500" />,
      action: () => onNavigate?.('attendance'),
    },

    {
      name: 'Fees',
      icon: <FaMoneyBillWave className="text-yellow-500" />,
      action: () => onNavigate?.('fees'),
    },

    {
      name: 'Teacher List',
      icon: <FaFolder className="text-amber-500" />,
      action: () => onNavigate?.('teacherList'),
    },
    {
      name: 'Student List',
      icon: <FaFolder className="text-amber-500" />,
      action: () => onNavigate?.('studentList'),
    },

    { name: 'Transport', icon: <FaBus className="text-orange-500" /> },
    { name: 'Leaves', icon: <FaFileAlt className="text-red-500" /> },
    { name: 'Routine', icon: <FaClock className="text-indigo-500" /> },
    { name: 'Calendar', icon: <FaCalendarAlt className="text-pink-500" /> },
    {
      name: 'Notices',
      icon: <FaBullhorn className="text-teal-500" />,
      action: () => onNavigate?.('notices'),
    },
    { name: 'Events', icon: <FaCalendarCheck className="text-cyan-500" /> },
    { name: 'Exam Marks', icon: <FaChartBar className="text-lime-500" /> },
    { name: 'Documents', icon: <FaFolder className="text-amber-500" /> },
  ];

  // Priority notifications data
  const notifications = [
    {
      id: 1,
      message: 'Urgent: Server maintenance scheduled for tonight',
      priority: 'high',
      time: '2 hours ago',
    },
    {
      id: 2,
      message: 'Student fee payment overdue for 5 students',
      priority: 'high',
      time: '4 hours ago',
    },
    {
      id: 3,
      message: 'New teacher application pending review',
      priority: 'medium',
      time: '1 day ago',
    },
    {
      id: 4,
      message: 'Classroom booking conflict in Room 101',
      priority: 'medium',
      time: '2 days ago',
    },
    {
      id: 5,
      message: 'Monthly attendance report generated',
      priority: 'low',
      time: '3 days ago',
    },
    {
      id: 6,
      message: 'Library book return reminder sent',
      priority: 'low',
      time: '1 week ago',
    },
  ].sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });

  const [activeTab, setActiveTab] = useState('home');
  const [heroIndex, setHeroIndex] = useState(0);
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const slider = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(slider);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: <FaHome /> },
    { id: 'alerts', label: 'Alerts', icon: <FaBell />, badge: true },
    { id: 'spacer', spacer: true },
    {
      id: 'attendance',
      label: 'Attendance',
      icon: <MdOutlineEventAvailable />,
    },
    { id: 'profile', label: 'Profile', icon: <FaUserCircle /> },
  ];

  const events = {
    5: { title: 'Unit Test', type: 'exam' },
    12: { title: 'Math Exam', type: 'exam' },
    18: { title: 'Holiday', type: 'holiday' },
    25: { title: 'Annual Day', type: 'event' },
  };

  return (
    <div className="min-h-screen bg-gray-100 p-3 sm:p-5 pb-24">
      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow-md p-4 flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xl">
            A
          </div>
          <div>
            <h2 className="font-semibold">Welcome Gossner Admin</h2>
            <span className="text-xs bg-green-100 text-green-600 px-2 rounded">
              Active
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onLogout}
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
          {/* HERO */}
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
                      heroIndex === i ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* CARDS */}
          {/* Students */}
          <div className="grid grid-cols-2 gap-4">
            <div className="cursor-pointer flex justify-between items-center p-5 rounded-2xl text-white bg-gradient-to-r from-blue-600 to-blue-400 shadow-md">
              <div>
                <p className="text-sm">Students</p>
                <h2 className="text-2xl font-bold">500</h2>
              </div>
              <FaUserCircle />
            </div>

            {/* Teachers */}
            <div className="cursor-pointer flex justify-between items-center p-5 rounded-2xl text-white bg-gradient-to-r from-red-500 to-red-400 shadow-md">
              <div>
                <p className="text-sm">Teachers</p>
                <h2 className="text-2xl font-bold">40</h2>
              </div>
              <FaBook />
            </div>

            <div className="flex justify-between items-center p-5 rounded-2xl text-white bg-gradient-to-r from-purple-600 to-indigo-400 shadow-md">
              <div>
                <p className="text-sm">Performance</p>
                <h2 className="text-2xl font-bold">89%</h2>
              </div>
              <FaChartBar />
            </div>

            <div className="flex justify-between items-center p-5 rounded-2xl text-white bg-gradient-to-r from-yellow-500 to-orange-400">
              <div>
                <p className="text-sm">Revenue</p>
                <h2 className="text-2xl font-bold">₹1.2L</h2>
              </div>
              <FaMoneyBillWave />
            </div>
          </div>
          {/* MENU */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-5">
            {menuItems.map((item, i) => (
              <div
                key={i}
                onClick={item.action}
                className={`bg-white p-3 rounded-xl shadow flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition ${
                  item.action ? 'hover:bg-blue-50' : ''
                }`}
              >
                {item.icon}
                <p className="text-xs">{item.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-5 mt-5 lg:mt-0">
          {/* CALENDAR + insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span className="text-gray-700">Exams</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                    <span className="text-gray-700">Holidays</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                    <span className="text-gray-700">Events</span>
                  </div>
                </div>
              </div>
            </div>

            {/* PRIORITY NOTIFICATIONS */}
            <div className="bg-white p-4 rounded-xl shadow w-full">
              <h3 className="text-red-600 font-semibold mb-3 flex items-center gap-2">
                <FaBell className="text-red-500" />
                Priority Notifications
              </h3>
              <div className="space-y-3 max-h-95 overflow-y-auto">
                {notifications.map((notification) => {
                  const priorityColors = {
                    high: 'bg-red-100 border-red-200 text-red-800',
                    medium: 'bg-yellow-100 border-yellow-200 text-yellow-800',
                    low: 'bg-green-100 border-green-200 text-green-800',
                  };
                  const priorityIcons = {
                    high: '🔴',
                    medium: '🟡',
                    low: '🟢',
                  };
                  return (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border-l-4 ${priorityColors[notification.priority]} cursor-pointer hover:shadow-md transition`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-sm">
                          {priorityIcons[notification.priority]}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-medium">
                            {notification.message}
                          </p>
                          <p className="text-xs opacity-70 mt-1">
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* GRAPH */}
          <div className="bg-white p-4 rounded-xl shadow mb-16">
            <h3 className="text-blue-600 font-semibold mb-3">Weekly Stats</h3>
            <ResponsiveContainer width="100%" height={200}>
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

      {/* NAVBAR */}
      <NavBar
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>
  );
};

export default AdminDash;

// import React, { useState } from 'react';
// import {
//   FaUserCircle,
//   FaBook,
//   FaClipboardList,
//   FaChartBar,
//   FaCalendarCheck,
//   FaMoneyBillWave,
//   FaFolder,
// } from 'react-icons/fa';

const cards = [
  {
    title: 'Student List',
    subtitle: 'View and manage all students',
    icon: <FaUserCircle className="text-2xl" />,
    action: 'studentList',
    bg: 'from-sky-500 to-blue-500',
  },
  {
    title: 'Teacher List',
    subtitle: 'View and manage all teachers',
    icon: <FaBook className="text-2xl" />,
    action: 'teacherList',
    bg: 'from-fuchsia-500 to-pink-500',
  },
  {
    title: 'Fees',
    subtitle: 'Manage student fees',
    icon: <FaMoneyBillWave className="text-2xl" />,
    action: 'fees',
    bg: 'from-green-500 to-teal-500',
  },
  {
    title: 'Attendance',
    subtitle: 'Track attendance stats',
    icon: <FaCalendarCheck className="text-2xl" />,
    bg: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Performance',
    subtitle: 'Check academic performance',
    icon: <FaChartBar className="text-2xl" />,
    bg: 'from-violet-500 to-indigo-500',
  },
  {
    title: 'Library',
    subtitle: 'Manage library resources',
    icon: <FaFolder className="text-2xl" />,
    bg: 'from-yellow-500 to-orange-500',
  },
];

// const AdminDash = ({ onNavigate }) => {
//   const [darkMode, setDarkMode] = useState(false);

//   return (
//     <div className={darkMode ? 'dark' : ''}>
//       <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-3 sm:p-5 pb-2">
//         {/* PROFILE CARD */}
//         <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-6 flex flex-col md:flex-row justify-between items-start gap-4">
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg text-2xl">
//               A
//             </div>
//             <div>
//               <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
//                 Welcome back, Admin
//               </h2>
//               <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
//                 Your admin dashboard is ready. Quick access cards help you reach
//                 the most important sections fast.
//               </p>
//             </div>
//           </div>

//           <div className="flex flex-wrap gap-3 items-center">
//             <button
//               onClick={() => setDarkMode(!darkMode)}
//               className="px-4 py-2 rounded-full bg-purple-500 text-white hover:bg-purple-600 transition"
//             >
//               {darkMode ? 'Light Mode' : 'Dark Mode'}
//             </button>
//             <div className="rounded-full bg-gray-100 dark:bg-gray-700 px-4 py-2 text-sm text-gray-700 dark:text-gray-200">
//               Live overview
//             </div>
//           </div>
//         </div>

//         <div className="mt-5 lg:grid lg:grid-cols-2 gap-5">
//           <div className="space-y-5">
//             <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-5">
//               <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
//                 Key Metrics
//               </h3>
//               <div className="mt-4 grid gap-4 sm:grid-cols-2">
//                 <div className="flex justify-between items-center rounded-3xl bg-gradient-to-r from-sky-500 to-blue-500 text-white p-5 shadow-lg">
//                   <div>
//                     <p className="text-sm opacity-80">Total Students</p>
//                     <p className="mt-2 text-3xl font-bold">500</p>
//                   </div>
//                   <div className="bg-white/20 p-3 rounded-xl">
//                     <FaChartBar />
//                   </div>
//                 </div>
//                 <div className="flex justify-between items-center rounded-3xl bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white p-5 shadow-lg">
//                   <div>
//                     <p className="text-sm opacity-80">Total Teachers</p>
//                     <p className="mt-2 text-3xl font-bold">40</p>
//                   </div>
//                   <div className="bg-white/20 p-3 rounded-xl">
//                     <FaBook />
//                   </div>
//                 </div>
//                 <div className="flex justify-between items-center rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-5 shadow-lg">
//                   <div>
//                     <p className="text-sm opacity-80">Pending Fees</p>
//                     <p className="mt-2 text-3xl font-bold">₹1.2L</p>
//                   </div>
//                   <div className="bg-white/20 p-3 rounded-xl">
//                     <FaMoneyBillWave />
//                   </div>
//                 </div>
//                 <div className="flex justify-between items-center rounded-3xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white p-5 shadow-lg">
//                   <div>
//                     <p className="text-sm opacity-80">Courses</p>
//                     <p className="mt-2 text-3xl font-bold">25</p>
//                   </div>
//                   <div className="bg-white/20 p-3 rounded-xl">
//                     <FaClipboardList />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-5">
//               <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
//                 Quick Actions
//               </h3>
//               <div className="mt-4 grid gap-4 sm:grid-cols-2">
//                 {cards.map((card) => (
//                   <button
//                     key={card.title}
//                     onClick={() => card.action && onNavigate?.(card.action)}
//                     className={`group rounded-3xl p-5 text-left transition hover:shadow-xl bg-gradient-to-br ${card.bg} text-white`}
//                   >
//                     <div className="flex items-center justify-between gap-4">
//                       <div>{card.icon}</div>
//                       <div className="rounded-2xl bg-white/20 px-3 py-2 text-xs uppercase tracking-wide">
//                         Quick Access
//                       </div>
//                     </div>
//                     <div className="mt-6">
//                       <h4 className="text-xl font-semibold">{card.title}</h4>
//                       <p className="mt-2 text-sm text-white/80">
//                         {card.subtitle}
//                       </p>
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-5">
//             <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
//               Insights
//             </h3>
//             <div className="mt-4 space-y-4">
//               <div className="rounded-3xl bg-gray-100 dark:bg-gray-900 p-4">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Attendance this week
//                 </p>
//                 <p className="text-2xl font-bold text-gray-900 dark:text-white">
//                   89%
//                 </p>
//               </div>
//               <div className="rounded-3xl bg-gray-100 dark:bg-gray-900 p-4">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Latest event
//                 </p>
//                 <p className="text-2xl font-bold text-gray-900 dark:text-white">
//                   Annual Exam Prep
//                 </p>
//               </div>
//               <div className="rounded-3xl bg-gray-100 dark:bg-gray-900 p-4">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Action required
//                 </p>
//                 <p className="text-2xl font-bold text-gray-900 dark:text-white">
//                   2 pending approvals
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-5 grid gap-5 lg:grid-cols-2">
//           <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-5">
//             <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
//               Overview
//             </h3>
//             <p className="mt-3 text-sm text-gray-500 dark:text-gray-300">
//               This view mimics the student dashboard layout while keeping the
//               admin quick access actions at the center. Use the cards above to
//               navigate directly to student and teacher pages.
//             </p>
//             <div className="mt-6 grid gap-4 sm:grid-cols-2">
//               <div className="rounded-3xl bg-slate-100 dark:bg-gray-900 p-4">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Routine
//                 </p>
//                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
//                   Schedule ready
//                 </p>
//               </div>
//               <div className="rounded-3xl bg-slate-100 dark:bg-gray-900 p-4">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Events
//                 </p>
//                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
//                   Exam planning
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-5">
//             <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
//               Activity Feed
//             </h3>
//             <ul className="mt-4 space-y-3">
//               <li className="rounded-3xl bg-gray-100 dark:bg-gray-900 p-4">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   New student registered
//                 </p>
//                 <p className="mt-2 font-medium text-gray-900 dark:text-white">
//                   12 minutes ago
//                 </p>
//               </li>
//               <li className="rounded-3xl bg-gray-100 dark:bg-gray-900 p-4">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Teacher attendance updated
//                 </p>
//                 <p className="mt-2 font-medium text-gray-900 dark:text-white">
//                   1 hour ago
//                 </p>
//               </li>
//               <li className="rounded-3xl bg-gray-100 dark:bg-gray-900 p-4">
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Fee summary generated
//                 </p>
//                 <p className="mt-2 font-medium text-gray-900 dark:text-white">
//                   Yesterday
//                 </p>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDash;
