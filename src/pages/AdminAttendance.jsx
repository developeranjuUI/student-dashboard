import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  MapPin,
  Calendar,
  Filter,
  TrendingUp,
  User,
  Clock,
} from 'lucide-react';
import { FaHome, FaBell, FaUserCircle } from 'react-icons/fa';
import { MdOutlineEventAvailable } from 'react-icons/md';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import NavBar from '../pages/NavBar';

// Generate attendance data for students
const generateAttendanceData = (dept, year, section) => {
  const firstNames = [
    'Aarav',
    'Bhavna',
    'Chirag',
    'Divya',
    'Eshan',
    'Fatima',
    'Gaurav',
    'Harshita',
    'Ishaan',
    'Jasmine',
    'Karan',
    'Lavanya',
    'Mehul',
    'Nikita',
    'Orion',
    'Priya',
  ];
  const lastNames = [
    'Sharma',
    'Singh',
    'Patel',
    'Gupta',
    'Kumar',
    'Khan',
    'Verma',
    'Reddy',
    'Iyer',
    'Nair',
  ];

  const students = [];
  for (let i = 0; i < 8; i++) {
    const firstName = firstNames[(Math.random() * firstNames.length) | 0];
    const lastName = lastNames[(Math.random() * lastNames.length) | 0];
    const classesAttended = Math.floor(Math.random() * 25) + 5;
    const totalClasses = 30;
    const attendancePercent = Math.round(
      (classesAttended / totalClasses) * 100
    );

    students.push({
      id: `${dept}${year}${section}${i + 1}`,
      name: `${firstName} ${lastName}`,
      roll: `${dept}${year}${section}${String(i + 1).padStart(3, '0')}`,
      dept: dept,
      year: year,
      section: section,
      attendancePercent,
      classesAttended,
      totalClasses,
      status:
        attendancePercent >= 75
          ? 'Good'
          : attendancePercent >= 60
            ? 'Warning'
            : 'Critical',
      lastAbsentDate: new Date(
        Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000
      ).toLocaleDateString(),
    });
  }
  return students;
};

// Data structure
const data = {
  BTech: {
    'Computer Science': {
      '1st Year': {
        A: generateAttendanceData('CS', '1', 'A'),
        B: generateAttendanceData('CS', '1', 'B'),
      },
      '2nd Year': {
        A: generateAttendanceData('CS', '2', 'A'),
        B: generateAttendanceData('CS', '2', 'B'),
      },
      '3rd Year': {
        A: generateAttendanceData('CS', '3', 'A'),
        B: generateAttendanceData('CS', '3', 'B'),
      },
      '4th Year': {
        A: generateAttendanceData('CS', '4', 'A'),
        B: generateAttendanceData('CS', '4', 'B'),
      },
    },
    'Information Technology': {
      '1st Year': {
        A: generateAttendanceData('IT', '1', 'A'),
        B: generateAttendanceData('IT', '1', 'B'),
      },
      '2nd Year': {
        A: generateAttendanceData('IT', '2', 'A'),
        B: generateAttendanceData('IT', '2', 'B'),
      },
      '3rd Year': {
        A: generateAttendanceData('IT', '3', 'A'),
        B: generateAttendanceData('IT', '3', 'B'),
      },
      '4th Year': {
        A: generateAttendanceData('IT', '4', 'A'),
        B: generateAttendanceData('IT', '4', 'B'),
      },
    },
    'Electronics & Communication': {
      '1st Year': {
        A: generateAttendanceData('ECE', '1', 'A'),
        B: generateAttendanceData('ECE', '1', 'B'),
      },
      '2nd Year': {
        A: generateAttendanceData('ECE', '2', 'A'),
        B: generateAttendanceData('ECE', '2', 'B'),
      },
    },
  },
  BCA: {
    '1st Year': {
      A: generateAttendanceData('BCA', '1', 'A'),
      B: generateAttendanceData('BCA', '1', 'B'),
    },
    '2nd Year': {
      A: generateAttendanceData('BCA', '2', 'A'),
      B: generateAttendanceData('BCA', '2', 'B'),
    },
  },
  BBA: {
    '1st Year': {
      A: generateAttendanceData('BBA', '1', 'A'),
      B: generateAttendanceData('BBA', '1', 'B'),
    },
    '2nd Year': {
      A: generateAttendanceData('BBA', '2', 'A'),
      B: generateAttendanceData('BBA', '2', 'B'),
    },
    '3rd Year': {
      A: generateAttendanceData('BBA', '3', 'A'),
      B: generateAttendanceData('BBA', '3', 'B'),
    },
  },
};

const AdminAttendance = ({ onBack }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'analytics'
  const [sortBy, setSortBy] = useState('attendance'); // 'name' or 'attendance'
  const [sortOrder, setSortOrder] = useState('desc');
  const [activeTab, setActiveTab] = useState('home');
  const [filterCollapsed, setFilterCollapsed] = useState(false);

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

  // Get all students data
  const allStudents = [];
  Object.keys(data).forEach((course) => {
    if (course === 'BTech') {
      Object.keys(data.BTech).forEach((dept) => {
        Object.keys(data.BTech[dept]).forEach((year) => {
          Object.keys(data.BTech[dept][year]).forEach((section) => {
            allStudents.push(...data.BTech[dept][year][section]);
          });
        });
      });
    } else {
      Object.keys(data[course]).forEach((year) => {
        Object.keys(data[course][year]).forEach((section) => {
          allStudents.push(...data[course][year][section]);
        });
      });
    }
  });

  // Calculate overview metrics
  const overallAttendance = Math.round(
    allStudents.reduce((sum, s) => sum + s.attendancePercent, 0) /
      allStudents.length
  );
  const todaysPresentCount = Math.floor(allStudents.length * 0.85);
  const lowAttendanceClasses = allStudents.filter(
    (s) => s.attendancePercent < 60
  ).length;
  const belowSeventyFive = allStudents.filter(
    (s) => s.attendancePercent < 75
  ).length;

  // Get filtered students
  const students =
    selectedCourse && selectedYear && selectedSection
      ? selectedDept
        ? data[selectedCourse]?.[selectedDept]?.[selectedYear]?.[
            selectedSection
          ] || []
        : data[selectedCourse]?.[selectedYear]?.[selectedSection] || []
      : [];

  const filteredStudents = students
    .filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.roll.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      let compareVal;
      if (sortBy === 'attendance') {
        compareVal = a.attendancePercent - b.attendancePercent;
      } else {
        compareVal = a.name.localeCompare(b.name);
      }
      return sortOrder === 'desc' ? -compareVal : compareVal;
    });

  // Prepare analytics data
  const departmentAttendance = [
    { dept: 'CS', attendance: 78 },
    { dept: 'IT', attendance: 82 },
    { dept: 'ECE', attendance: 71 },
    { dept: 'BCA', attendance: 85 },
  ];

  const attendanceTrend = [
    { week: 'Week 1', attendance: 80 },
    { week: 'Week 2', attendance: 78 },
    { week: 'Week 3', attendance: 82 },
    { week: 'Week 4', attendance: 85 },
    { week: 'Week 5', attendance: 79 },
  ];

  const presentAbsentRatio = [
    { name: 'Present', value: todaysPresentCount, color: '#10b981' },
    {
      name: 'Absent',
      value: allStudents.length - todaysPresentCount,
      color: '#ef4444',
    },
  ];

  const handleResetFilters = () => {
    setSelectedCourse(null);
    setSelectedDept(null);
    setSelectedYear(null);
    setSelectedSection(null);
    setSearch('');
    setFilterCollapsed(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Good':
        return 'bg-green-100 text-green-700';
      case 'Warning':
        return 'bg-yellow-100 text-yellow-700';
      case 'Critical':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 pb-24">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                onClick={onBack}
                className="px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
              >
                ←
              </button>
            )}
            {/* <div className="w-10 h-10 rounded-full bg-linear-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow">
              <Clock size={24} />
            </div> */}
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Attendance Management
              </h1>
              <p className="text-xs text-gray-500">
                {selectedCourse &&
                  `${selectedCourse}${selectedDept ? ` • ${selectedDept}` : ''} • ${selectedYear} • Section ${selectedSection}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {selectedCourse && (
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition flex items-center gap-2"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* OVERVIEW CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-linear-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80">Overall Attendance</p>
                <h2 className="text-3xl font-bold">{overallAttendance}%</h2>
                <p className="text-xs opacity-70 mt-1">College-wide average</p>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <TrendingUp size={24} />
              </div>
            </div>
          </div>

          <div className="bg-linear-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80">Today's Present</p>
                <h2 className="text-3xl font-bold">{todaysPresentCount}</h2>
                <p className="text-xs opacity-70 mt-1">
                  out of {allStudents.length} students
                </p>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <User size={24} />
              </div>
            </div>
          </div>

          <div className="bg-linear-to-r from-orange-500 to-red-500 text-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80">Low Attendance</p>
                <h2 className="text-3xl font-bold">{lowAttendanceClasses}</h2>
                <p className="text-xs opacity-70 mt-1">Below 60% threshold</p>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <TrendingUp size={24} />
              </div>
            </div>
          </div>

          <div className="bg-linear-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80">Needs Attention</p>
                <h2 className="text-3xl font-bold">{belowSeventyFive}</h2>
                <p className="text-xs opacity-70 mt-1">Below 75% mark</p>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <Clock size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* FILTER SUMMARY */}
        {selectedCourse &&
          selectedYear &&
          selectedSection &&
          (selectedCourse !== 'BTech' || selectedDept) &&
          filterCollapsed && (
            <div className="bg-white rounded-2xl shadow-md p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500">Filters applied</p>
                <p className="mt-2 font-semibold text-gray-900">
                  {selectedCourse}
                  {selectedDept ? ` • ${selectedDept}` : ''} • {selectedYear} •
                  Section {selectedSection}
                </p>
              </div>
              <button
                onClick={() => setFilterCollapsed(false)}
                className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition"
              >
                Edit Filters
              </button>
            </div>
          )}

        {/* FILTER SECTION */}
        {!filterCollapsed && (
          <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
            <div className="flex items-start gap-3 mb-6">
                <Filter size={24} className="text-purple-600 mt-1" />
                <div>
                    <h2 className="text-xl font-bold text-gray-800">
                    Refine Student List
                    </h2>
                    <p className="text-sm text-gray-500">
                    Apply filters to quickly locate the students or classes based on attendance criteria.
                    </p>
                </div>
                </div>

            <div className="space-y-6">
              {(selectedCourse || selectedDept || selectedYear) && (
                <div className="flex flex-wrap gap-3">
                  {selectedCourse && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-cyan-50 text-cyan-700 px-4 py-2 text-sm font-semibold">
                      Course: {selectedCourse}
                    </span>
                  )}
                  {selectedDept && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 text-purple-700 px-4 py-2 text-sm font-semibold">
                      Department: {selectedDept}
                    </span>
                  )}
                  {selectedYear && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 text-blue-700 px-4 py-2 text-sm font-semibold">
                      Year: {selectedYear}
                    </span>
                  )}
                </div>
              )}

              {/* COURSE SELECTION */}
              {!selectedCourse && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-cyan-600" />
                    Select Course
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {Object.keys(data).map((course) => (
                      <button
                        key={course}
                        onClick={() => {
                          setSelectedCourse(course);
                          setSelectedDept(null);
                          setSelectedYear(null);
                          setSelectedSection(null);
                          setFilterCollapsed(false);
                        }}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 text-left font-bold ${
                          selectedCourse === course
                            ? 'border-cyan-600 bg-cyan-50 text-cyan-700 shadow-lg'
                            : 'border-gray-200 hover:border-cyan-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {course}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* DEPARTMENT SELECTION - Only for BTech */}
              {selectedCourse === 'BTech' && !selectedDept && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-purple-600" />
                    Select Department
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.keys(data['BTech']).map((dept) => (
                      <button
                        key={dept}
                        onClick={() => {
                          setSelectedDept(dept);
                          setSelectedYear(null);
                          setSelectedSection(null);
                          setFilterCollapsed(false);
                        }}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 text-left font-medium ${
                          selectedDept === dept
                            ? 'border-purple-600 bg-purple-50 text-purple-600 shadow-lg'
                            : 'border-gray-200 hover:border-purple-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* YEAR SELECTION */}
              {selectedCourse &&
                (selectedCourse !== 'BTech' || selectedDept) &&
                !selectedYear && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <BookOpen size={20} className="text-blue-600" />
                      Select Year
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {(selectedCourse === 'BTech' && selectedDept
                        ? Object.keys(data['BTech'][selectedDept])
                        : selectedCourse
                          ? Object.keys(data[selectedCourse])
                          : []
                      ).map((year) => (
                        <button
                          key={year}
                          onClick={() => {
                            setSelectedYear(year);
                            setSelectedSection(null);
                            setFilterCollapsed(false);
                          }}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 font-medium text-sm ${
                            selectedYear === year
                              ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-md'
                              : 'border-gray-200 hover:border-blue-300 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {year}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              {/* SECTION SELECTION */}
              {selectedYear && !selectedSection && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <MapPin size={20} className="text-indigo-600" />
                    Select Section
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {(selectedCourse === 'BTech' && selectedDept
                      ? Object.keys(data['BTech'][selectedDept][selectedYear])
                      : selectedCourse
                        ? Object.keys(data[selectedCourse][selectedYear])
                        : []
                    ).map((section) => {
                      const sectionData =
                        selectedCourse === 'BTech' && selectedDept
                          ? data['BTech'][selectedDept][selectedYear][section]
                          : selectedCourse
                            ? data[selectedCourse][selectedYear][section]
                            : [];
                      const sectionStudentCount = sectionData.length;
                      return (
                        <button
                          key={section}
                          onClick={() => {
                            setSelectedSection(section);
                            setFilterCollapsed(true);
                          }}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 font-medium ${
                            selectedSection === section
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-600 shadow-md'
                              : 'border-gray-200 hover:border-indigo-300 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <div className="text-center">
                            <div>Section {section}</div>
                            <div className="text-xs opacity-70">
                              ({sectionStudentCount} students)
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* CONTENT AREA - Show when filters applied */}
        {selectedCourse &&
          selectedYear &&
          selectedSection &&
          (selectedCourse !== 'BTech' || selectedDept) && (
            <>
              {/* SEARCH AND TOGGLE */}
              <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 md:max-w-sm">
                  <Search
                    className="absolute left-3 top-3 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search by name or roll number..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('table')}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      viewMode === 'table'
                        ? 'bg-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    📊 Table View
                  </button>
                  <button
                    onClick={() => setViewMode('analytics')}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      viewMode === 'analytics'
                        ? 'bg-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    📈 Analytics
                  </button>
                </div>
              </div>

              {/* TABLE VIEW */}
              {viewMode === 'table' && (
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Student
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Roll No
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Dept/Year
                          </th>
                          <th
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                            onClick={() => {
                              if (sortBy === 'attendance') {
                                setSortOrder(
                                  sortOrder === 'desc' ? 'asc' : 'desc'
                                );
                              } else {
                                setSortBy('attendance');
                                setSortOrder('desc');
                              }
                            }}
                          >
                            Attendance %{' '}
                            {sortBy === 'attendance' &&
                              (sortOrder === 'desc' ? '↓' : '↑')}
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Classes
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Last Absent
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredStudents.map((student) => (
                          <tr
                            key={student.id}
                            className="hover:bg-gray-50 transition"
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-linear-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                                  {student.name.charAt(0)}
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-gray-900">
                                    {student.name}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                              {student.roll}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {student.dept}/{student.year}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition ${
                                      student.attendancePercent >= 75
                                        ? 'bg-green-500'
                                        : student.attendancePercent >= 60
                                          ? 'bg-yellow-500'
                                          : 'bg-red-500'
                                    }`}
                                    style={{
                                      width: `${student.attendancePercent}%`,
                                    }}
                                  />
                                </div>
                                <span className="text-sm font-semibold text-gray-900">
                                  {student.attendancePercent}%
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {student.classesAttended}/{student.totalClasses}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                                  student.status
                                )}`}
                              >
                                {student.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {student.lastAbsentDate}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ANALYTICS VIEW */}
              {viewMode === 'analytics' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Department Attendance */}
                  <div className="bg-white rounded-2xl shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Attendance by Department
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={departmentAttendance}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="dept" />
                        <YAxis />
                        <Tooltip />
                        <Bar
                          dataKey="attendance"
                          fill="#667eea"
                          radius={[8, 8, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Attendance Trend */}
                  <div className="bg-white rounded-2xl shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Attendance Trend
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={attendanceTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="attendance"
                          stroke="#667eea"
                          strokeWidth={3}
                          dot={{ fill: '#667eea', r: 6 }}
                          activeDot={{ r: 8 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Present vs Absent */}
                  <div className="bg-white rounded-2xl shadow-md p-6 lg:col-span-2 flex flex-col items-center">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Today's Attendance Ratio
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={presentAbsentRatio}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {presentAbsentRatio.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </>
          )}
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

export default AdminAttendance;
