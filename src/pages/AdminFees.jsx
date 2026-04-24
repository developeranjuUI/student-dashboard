import React, { useState } from 'react';
import {
  X,
  Filter,
  Search,
  Users,
  BookOpen,
  MapPin,
  DollarSign,
  Grid3X3,
  Table,
  CreditCard,
  FileText,
  MessageSquare,
  Bell,
} from 'lucide-react';
import { FaHome, FaBell, FaUserCircle } from 'react-icons/fa';
import { MdOutlineEventAvailable } from 'react-icons/md';
import NavBar from '../pages/NavBar';

// Dummy data for students with fees
const generateStudentsWithFees = (dept, year, section) => {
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
    'Qasim',
    'Ravi',
    'Shreya',
    'Tarun',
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
    const totalFees = 50000; // Total fees per student
    const paidFees = Math.floor(Math.random() * totalFees);
    const pendingFees = totalFees - paidFees;
    students.push({
      id: `${dept}${year}${section}${i + 1}`,
      name: `${firstName} ${lastName}`,
      roll: `${dept}${year}${section}${String(i + 1).padStart(3, '0')}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@student.com`,
      totalFees,
      paidFees,
      pendingFees,
    });
  }
  return students;
};

const data = {
  BTech: {
    'Computer Science': {
      '1st Year': {
        A: generateStudentsWithFees('CS', '1', 'A'),
        B: generateStudentsWithFees('CS', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudentsWithFees('CS', '2', 'A'),
        B: generateStudentsWithFees('CS', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudentsWithFees('CS', '3', 'A'),
        B: generateStudentsWithFees('CS', '3', 'B'),
      },
      '4th Year': {
        A: generateStudentsWithFees('CS', '4', 'A'),
        B: generateStudentsWithFees('CS', '4', 'B'),
      },
    },
    'Information Technology': {
      '1st Year': {
        A: generateStudentsWithFees('IT', '1', 'A'),
        B: generateStudentsWithFees('IT', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudentsWithFees('IT', '2', 'A'),
        B: generateStudentsWithFees('IT', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudentsWithFees('IT', '3', 'A'),
        B: generateStudentsWithFees('IT', '3', 'B'),
      },
      '4th Year': {
        A: generateStudentsWithFees('IT', '4', 'A'),
        B: generateStudentsWithFees('IT', '4', 'B'),
      },
    },
    'AI & Machine Learning': {
      '1st Year': {
        A: generateStudentsWithFees('AIML', '1', 'A'),
        B: generateStudentsWithFees('AIML', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudentsWithFees('AIML', '2', 'A'),
        B: generateStudentsWithFees('AIML', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudentsWithFees('AIML', '3', 'A'),
        B: generateStudentsWithFees('AIML', '3', 'B'),
      },
    },
    'Electronics & Communication': {
      '1st Year': {
        A: generateStudentsWithFees('ECE', '1', 'A'),
        B: generateStudentsWithFees('ECE', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudentsWithFees('ECE', '2', 'A'),
        B: generateStudentsWithFees('ECE', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudentsWithFees('ECE', '3', 'A'),
        B: generateStudentsWithFees('ECE', '3', 'B'),
      },
      '4th Year': {
        A: generateStudentsWithFees('ECE', '4', 'A'),
        B: generateStudentsWithFees('ECE', '4', 'B'),
      },
    },
    'Electrical Engineering': {
      '1st Year': {
        A: generateStudentsWithFees('EE', '1', 'A'),
        B: generateStudentsWithFees('EE', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudentsWithFees('EE', '2', 'A'),
        B: generateStudentsWithFees('EE', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudentsWithFees('EE', '3', 'A'),
        B: generateStudentsWithFees('EE', '3', 'B'),
      },
      '4th Year': {
        A: generateStudentsWithFees('EE', '4', 'A'),
        B: generateStudentsWithFees('EE', '4', 'B'),
      },
    },
    'Mechanical Engineering': {
      '1st Year': {
        A: generateStudentsWithFees('ME', '1', 'A'),
        B: generateStudentsWithFees('ME', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudentsWithFees('ME', '2', 'A'),
        B: generateStudentsWithFees('ME', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudentsWithFees('ME', '3', 'A'),
        B: generateStudentsWithFees('ME', '3', 'B'),
      },
      '4th Year': {
        A: generateStudentsWithFees('ME', '4', 'A'),
        B: generateStudentsWithFees('ME', '4', 'B'),
      },
    },
    'Civil Engineering': {
      '1st Year': {
        A: generateStudentsWithFees('CE', '1', 'A'),
        B: generateStudentsWithFees('CE', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudentsWithFees('CE', '2', 'A'),
        B: generateStudentsWithFees('CE', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudentsWithFees('CE', '3', 'A'),
        B: generateStudentsWithFees('CE', '3', 'B'),
      },
      '4th Year': {
        A: generateStudentsWithFees('CE', '4', 'A'),
        B: generateStudentsWithFees('CE', '4', 'B'),
      },
    },
  },
  BCA: {
    '1st Year': {
      A: generateStudentsWithFees('BCA', '1', 'A'),
      B: generateStudentsWithFees('BCA', '1', 'B'),
    },
    '2nd Year': {
      A: generateStudentsWithFees('BCA', '2', 'A'),
      B: generateStudentsWithFees('BCA', '2', 'B'),
    },
    '3rd Year': {
      A: generateStudentsWithFees('BCA', '3', 'A'),
      B: generateStudentsWithFees('BCA', '3', 'B'),
    },
  },
  BBA: {
    '1st Year': {
      A: generateStudentsWithFees('BBA', '1', 'A'),
      B: generateStudentsWithFees('BBA', '1', 'B'),
    },
    '2nd Year': {
      A: generateStudentsWithFees('BBA', '2', 'A'),
      B: generateStudentsWithFees('BBA', '2', 'B'),
    },
    '3rd Year': {
      A: generateStudentsWithFees('BBA', '3', 'A'),
      B: generateStudentsWithFees('BBA', '3', 'B'),
    },
  },
};

// Top defaulters data (placeholder)
const topDefaulters = [
  { id: 1, name: 'Rahul Sharma', roll: 'CS101', pendingFees: 45000 },
  { id: 2, name: 'Priya Patel', roll: 'IT102', pendingFees: 42000 },
  { id: 3, name: 'Amit Kumar', roll: 'ECE103', pendingFees: 38000 },
  { id: 4, name: 'Sneha Singh', roll: 'ME104', pendingFees: 35000 },
  { id: 5, name: 'Vikram Rao', roll: 'CE105', pendingFees: 32000 },
];

const AdminFees = ({ onBack }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
  const [filterCollapsed, setFilterCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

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

  // Calculate overall college totals (all students)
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

  const overallPending = allStudents.reduce((sum, s) => sum + s.pendingFees, 0);
  const overallPaid = allStudents.reduce((sum, s) => sum + s.paidFees, 0);

  const students =
    selectedCourse && selectedYear && selectedSection
      ? selectedDept
        ? data[selectedCourse]?.[selectedDept]?.[selectedYear]?.[
            selectedSection
          ] || []
        : data[selectedCourse]?.[selectedYear]?.[selectedSection] || []
      : [];

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.toLowerCase().includes(search.toLowerCase())
  );

  // Calculate filtered totals
  const totalPending = filteredStudents.reduce(
    (sum, s) => sum + s.pendingFees,
    0
  );
  const totalPaid = filteredStudents.reduce((sum, s) => sum + s.paidFees, 0);

  const handleResetFilters = () => {
    setSelectedCourse(null);
    setSelectedDept(null);
    setSelectedYear(null);
    setSelectedSection(null);
    setSearch('');
    setFilterCollapsed(false);
  };

  const handlePayNow = (studentId) => {
    // Placeholder for payment functionality
    alert(`Payment initiated for student ${studentId}`);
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
              <DollarSign size={24} />
            </div> */}
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Fee Management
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
                {/* <X size={16} />  */}
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {selectedCourse &&
        selectedYear &&
        selectedSection &&
        (selectedCourse !== 'BTech' || selectedDept) ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-linear-to-r from-red-500 to-red-600 text-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Overall Pending Fees</p>
                  <p className="text-3xl font-bold">
                    ₹{overallPending.toLocaleString()}
                  </p>
                  <p className="text-xs opacity-70 mt-1">College-wide total</p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl">
                  <DollarSign size={24} />
                </div>
              </div>
            </div>
            <div className="bg-linear-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Overall Paid Fees</p>
                  <p className="text-3xl font-bold">
                    ₹{overallPaid.toLocaleString()}
                  </p>
                  <p className="text-xs opacity-70 mt-1">College-wide total</p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl">
                  <DollarSign size={24} />
                </div>
              </div>
            </div>
            <div className="bg-linear-to-r from-orange-500 to-red-500 text-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Filtered Pending Fees</p>
                  <p className="text-3xl font-bold">
                    ₹{totalPending.toLocaleString()}
                  </p>
                  <p className="text-xs opacity-70 mt-1">
                    {selectedCourse}
                    {selectedDept ? ` • ${selectedDept}` : ''} • {selectedYear}{' '}
                    • Section {selectedSection}
                  </p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl">
                  <DollarSign size={24} />
                </div>
              </div>
            </div>
            <div className="bg-linear-to-r from-teal-500 to-green-500 text-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Filtered Paid Fees</p>
                  <p className="text-3xl font-bold">
                    ₹{totalPaid.toLocaleString()}
                  </p>
                  <p className="text-xs opacity-70 mt-1">
                    {selectedCourse}
                    {selectedDept ? ` • ${selectedDept}` : ''} • {selectedYear}{' '}
                    • Section {selectedSection}
                  </p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl">
                  <DollarSign size={24} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-linear-to-r from-red-500 to-red-600 text-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Overall Pending Fees</p>
                  <p className="text-3xl font-bold">
                    ₹{overallPending.toLocaleString()}
                  </p>
                  <p className="text-xs opacity-70 mt-1">College-wide total</p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl">
                  <DollarSign size={24} />
                </div>
              </div>
            </div>
            <div className="bg-linear-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Overall Paid Fees</p>
                  <p className="text-3xl font-bold">
                    ₹{overallPaid.toLocaleString()}
                  </p>
                  <p className="text-xs opacity-70 mt-1">College-wide total</p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl">
                  <DollarSign size={24} />
                </div>
              </div>
            </div>
          </div>
        )}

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

        {/* FILTER AND INSIGHTS GRID */}
        {!filterCollapsed && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* LEFT COLUMN - FILTERS */}
            <div className="h-full">
              <div className="bg-white rounded-2xl shadow-md p-6 h-full">
                <div className="flex items-start gap-3 mb-6">
                  <Filter size={24} className="text-purple-600 mt-1" />
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      Refine Student List
                    </h2>
                    <p className="text-sm text-gray-500">
                      Apply filters to quickly locate the students or classes
                      based on Fee criteria, below are some of the steps.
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

                  {/* DEPARTMENT SELECTION - Only for BTech */}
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
                          disabled={selectedCourse !== 'BTech'}
                          className={`p-4 rounded-xl border-2 transition-all duration-200 text-left font-medium ${
                            selectedCourse !== 'BTech'
                              ? 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                              : selectedDept === dept
                                ? 'border-purple-600 bg-purple-50 text-purple-600 shadow-lg'
                                : 'border-gray-200 hover:border-purple-300 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {dept}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* YEAR SELECTION */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <BookOpen size={20} className="text-blue-600" />
                      Select Year
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {(selectedCourse === 'BTech' && selectedDept
                        ? Object.keys(data['BTech'][selectedDept])
                        : selectedCourse && selectedCourse !== 'BTech'
                          ? Object.keys(data[selectedCourse])
                          : ['1st Year', '2nd Year', '3rd Year', '4th Year']
                      ).map((year) => (
                        <button
                          key={year}
                          onClick={() => {
                            setSelectedYear(year);
                            setSelectedSection(null);
                            setFilterCollapsed(false);
                          }}
                          disabled={!selectedCourse}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 font-medium text-sm ${
                            !selectedCourse
                              ? 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                              : selectedYear === year
                                ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-md'
                                : 'border-gray-200 hover:border-blue-300 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {year}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* SECTION SELECTION */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <MapPin size={20} className="text-indigo-600" />
                      Select Section
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {(selectedCourse && selectedYear
                        ? selectedCourse === 'BTech' && selectedDept
                          ? Object.keys(
                              data['BTech'][selectedDept][selectedYear]
                            )
                          : selectedCourse
                            ? Object.keys(data[selectedCourse][selectedYear])
                            : []
                        : ['A', 'B']
                      ).map((section) => {
                        const sectionData =
                          selectedCourse && selectedYear
                            ? selectedCourse === 'BTech' && selectedDept
                              ? data['BTech'][selectedDept][selectedYear][
                                  section
                                ]
                              : selectedCourse
                                ? data[selectedCourse][selectedYear][section]
                                : []
                            : [];
                        const sectionStudentCount = sectionData
                          ? sectionData.length
                          : 0;
                        return (
                          <button
                            key={section}
                            onClick={() => {
                              setSelectedSection(section);
                              setFilterCollapsed(true);
                            }}
                            disabled={!selectedCourse || !selectedYear}
                            className={`p-3 rounded-lg border-2 transition-all duration-200 font-medium ${
                              !selectedCourse || !selectedYear
                                ? 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                                : selectedSection === section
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
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - ACTIONABLE INSIGHTS */}
            <div className="flex flex-col gap-6 h-full">
              {/* TOP DEFAULTERS CARD */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Bell size={20} className="text-red-600" />
                    Urgent: Top Defaulters
                  </h3>
                  <button className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition">
                    Notify All
                  </button>
                </div>
                <div className="space-y-3">
                  {topDefaulters.map((student) => (
                    <div
                      key={student.id}
                      className="flex items-center justify-between p-3 bg-red-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-800">
                          {student.name}
                        </p>
                        <p className="text-sm text-gray-500">{student.roll}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-red-600 font-semibold">
                          ₹{student.pendingFees.toLocaleString()}
                        </span>
                        <button className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded hover:bg-red-200 transition">
                          Notify
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* QUICK ACTIONS CARD */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Users size={20} className="text-purple-600" />
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition">
                    <FileText size={18} />
                    <span className="font-medium">
                      Generate Fee Defaulter Report
                    </span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition">
                    <MessageSquare size={18} />
                    <span className="font-medium">
                      Send Bulk SMS/Email Reminders
                    </span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-lg transition">
                    <CreditCard size={18} />
                    <span className="font-medium">
                      Add Manual Offline Payment
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STUDENT FEES LIST - Only show if filters applied */}
        {selectedCourse &&
          selectedYear &&
          selectedSection &&
          (selectedCourse !== 'BTech' || selectedDept) && (
            <>
              {/* SEARCH AND VIEW TOGGLE */}
              <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 md:max-w-sm">
                  <Search
                    className="absolute left-3 top-3 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search by name, email, or roll number..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('cards')}
                    className={`p-2 rounded-lg transition ${
                      viewMode === 'cards'
                        ? 'bg-purple-100 text-purple-600'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Grid3X3 size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('table')}
                    className={`p-2 rounded-lg transition ${
                      viewMode === 'table'
                        ? 'bg-purple-100 text-purple-600'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Table size={20} />
                  </button>
                </div>
              </div>

              {/* STUDENT CARDS VIEW */}
              {viewMode === 'cards' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredStudents.map((student) => (
                    <div
                      key={student.id}
                      className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-linear-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {student.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {student.roll}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">
                            Total Fees:
                          </span>
                          <span className="font-semibold">
                            ₹{student.totalFees.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-600">Paid:</span>
                          <span className="font-semibold text-green-600">
                            ₹{student.paidFees.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-red-600">Pending:</span>
                          <span className="font-semibold text-red-600">
                            ₹{student.pendingFees.toLocaleString()}
                          </span>
                        </div>
                        {student.pendingFees > 0 && (
                          <button
                            onClick={() => handlePayNow(student.id)}
                            className="w-full mt-4 bg-linear-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2"
                          >
                            <CreditCard size={16} />
                            Pay Now
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* STUDENT TABLE VIEW */}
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
                            Roll Number
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Total Fees
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Paid
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Pending
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredStudents.map((student) => (
                          <tr key={student.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-10 h-10 rounded-full bg-linear-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                                  {student.name.charAt(0)}
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">
                                    {student.name}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {student.email}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {student.roll}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              ₹{student.totalFees.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-medium">
                              ₹{student.paidFees.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-medium">
                              ₹{student.pendingFees.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              {student.pendingFees > 0 && (
                                <button
                                  onClick={() => handlePayNow(student.id)}
                                  className="bg-linear-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition flex items-center gap-1"
                                >
                                  <CreditCard size={14} />
                                  Pay Now
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
      </div>
      <NavBar
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>
  );
};

export default AdminFees;
