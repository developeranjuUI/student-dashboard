import { useState } from 'react';
import { X, Filter, Search, Users, BookOpen, MapPin } from 'lucide-react';
import { FaHome, FaBell, FaUserCircle } from 'react-icons/fa';
import { MdOutlineEventAvailable } from 'react-icons/md';
import NavBar from '../pages/NavBar';

// Comprehensive dummy data across all departments
const generateStudents = (dept, year, section) => {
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
    students.push({
      id: `${dept}${year}${section}${i + 1}`,
      name: `${firstName} ${lastName}`,
      roll: `${dept}${year}${section}${String(i + 1).padStart(3, '0')}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@student.com`,
      phone: `+91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
      gpa: (Math.random() * 1.5 + 7.5).toFixed(2),
      status: Math.random() > 0.1 ? 'Active' : 'Leave',
    });
  }
  return students;
};

const data = {
  BTech: {
    'Computer Science': {
      '1st Year': {
        A: generateStudents('CS', '1', 'A'),
        B: generateStudents('CS', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudents('CS', '2', 'A'),
        B: generateStudents('CS', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudents('CS', '3', 'A'),
        B: generateStudents('CS', '3', 'B'),
      },
      '4th Year': {
        A: generateStudents('CS', '4', 'A'),
        B: generateStudents('CS', '4', 'B'),
      },
    },
    'Information Technology': {
      '1st Year': {
        A: generateStudents('IT', '1', 'A'),
        B: generateStudents('IT', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudents('IT', '2', 'A'),
        B: generateStudents('IT', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudents('IT', '3', 'A'),
        B: generateStudents('IT', '3', 'B'),
      },
      '4th Year': {
        A: generateStudents('IT', '4', 'A'),
        B: generateStudents('IT', '4', 'B'),
      },
    },
    'AI & Machine Learning': {
      '1st Year': {
        A: generateStudents('AIML', '1', 'A'),
        B: generateStudents('AIML', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudents('AIML', '2', 'A'),
        B: generateStudents('AIML', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudents('AIML', '3', 'A'),
        B: generateStudents('AIML', '3', 'B'),
      },
    },
    'Electronics & Communication': {
      '1st Year': {
        A: generateStudents('ECE', '1', 'A'),
        B: generateStudents('ECE', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudents('ECE', '2', 'A'),
        B: generateStudents('ECE', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudents('ECE', '3', 'A'),
        B: generateStudents('ECE', '3', 'B'),
      },
      '4th Year': {
        A: generateStudents('ECE', '4', 'A'),
        B: generateStudents('ECE', '4', 'B'),
      },
    },
    'Electrical Engineering': {
      '1st Year': {
        A: generateStudents('EE', '1', 'A'),
        B: generateStudents('EE', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudents('EE', '2', 'A'),
        B: generateStudents('EE', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudents('EE', '3', 'A'),
        B: generateStudents('EE', '3', 'B'),
      },
      '4th Year': {
        A: generateStudents('EE', '4', 'A'),
        B: generateStudents('EE', '4', 'B'),
      },
    },
    'Mechanical Engineering': {
      '1st Year': {
        A: generateStudents('ME', '1', 'A'),
        B: generateStudents('ME', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudents('ME', '2', 'A'),
        B: generateStudents('ME', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudents('ME', '3', 'A'),
        B: generateStudents('ME', '3', 'B'),
      },
      '4th Year': {
        A: generateStudents('ME', '4', 'A'),
        B: generateStudents('ME', '4', 'B'),
      },
    },
    'Civil Engineering': {
      '1st Year': {
        A: generateStudents('CE', '1', 'A'),
        B: generateStudents('CE', '1', 'B'),
      },
      '2nd Year': {
        A: generateStudents('CE', '2', 'A'),
        B: generateStudents('CE', '2', 'B'),
      },
      '3rd Year': {
        A: generateStudents('CE', '3', 'A'),
        B: generateStudents('CE', '3', 'B'),
      },
      '4th Year': {
        A: generateStudents('CE', '4', 'A'),
        B: generateStudents('CE', '4', 'B'),
      },
    },
  },
  BCA: {
    '1st Year': {
      A: generateStudents('BCA', '1', 'A'),
      B: generateStudents('BCA', '1', 'B'),
    },
    '2nd Year': {
      A: generateStudents('BCA', '2', 'A'),
      B: generateStudents('BCA', '2', 'B'),
    },
    '3rd Year': {
      A: generateStudents('BCA', '3', 'A'),
      B: generateStudents('BCA', '3', 'B'),
    },
  },
  BBA: {
    '1st Year': {
      A: generateStudents('BBA', '1', 'A'),
      B: generateStudents('BBA', '1', 'B'),
    },
    '2nd Year': {
      A: generateStudents('BBA', '2', 'A'),
      B: generateStudents('BBA', '2', 'B'),
    },
    '3rd Year': {
      A: generateStudents('BBA', '3', 'A'),
      B: generateStudents('BBA', '3', 'B'),
    },
  },
};

export default function StudentList({ onBack }) {
  const [showFilterModal, setShowFilterModal] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('cards');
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

  const handleApplyFilters = () => {
    const isValid =
      selectedCourse &&
      selectedYear &&
      selectedSection &&
      (selectedCourse !== 'BTech' || selectedDept);
    if (isValid) {
      setShowFilterModal(false);
    }
  };

  const handleResetFilters = () => {
    setSelectedCourse(null);
    setSelectedDept(null);
    setSelectedYear(null);
    setSelectedSection(null);
    setSearch('');
    setShowFilterModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-24">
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
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow">
              <Users size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Student Directory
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
                Change Filter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* FILTER MODAL */}
        {showFilterModal && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Filter size={28} />
                  <div>
                    <h2 className="text-2xl font-bold">Filter Students</h2>
                    <p className="text-purple-100 text-sm">
                      Select course, department (if applicable), year, and
                      section
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="text-white hover:bg-white/20 p-2 rounded-lg transition"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* COURSE SELECTION */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-cyan-600" />
                    Step 1: Select Course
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
                        }}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 text-left font-bold text-lg ${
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
                {selectedCourse === 'BTech' && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <BookOpen size={20} className="text-purple-600" />
                      Step 2: Select Department
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {Object.keys(data['BTech']).map((dept) => (
                        <button
                          key={dept}
                          onClick={() => {
                            setSelectedDept(dept);
                            setSelectedYear(null);
                            setSelectedSection(null);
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
                  (selectedCourse !== 'BTech' || selectedDept) && (
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <BookOpen size={20} className="text-blue-600" />
                        Step {selectedCourse === 'BTech' ? '3' : '2'}: Select
                        Year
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
                {selectedYear && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <MapPin size={20} className="text-indigo-600" />
                      Step {selectedCourse === 'BTech' ? '4' : '3'}: Select
                      Section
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
                            onClick={() => setSelectedSection(section)}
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

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleApplyFilters}
                    disabled={
                      !selectedCourse ||
                      !selectedYear ||
                      !selectedSection ||
                      (selectedCourse === 'BTech' && !selectedDept)
                    }
                    className="flex-1 py-3 px-6 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Apply Filters & View Students
                  </button>
                </div>

                <p className="text-center text-sm text-gray-500">
                  💡 Complete all required steps to view the student list
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STUDENT LIST - Only show if filters applied */}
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
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none bg-white shadow-sm transition"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('cards')}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      viewMode === 'cards'
                        ? 'bg-purple-600 text-white shadow'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    📇 Cards
                  </button>
                  <button
                    onClick={() => setViewMode('table')}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      viewMode === 'table'
                        ? 'bg-purple-600 text-white shadow'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    📊 Table
                  </button>
                </div>
              </div>

              {/* RESULTS INFO */}
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-800 text-sm">
                📌 Showing{' '}
                <span className="font-bold">{filteredStudents.length}</span>{' '}
                students from{' '}
                <span className="font-bold">{selectedCourse}</span>
                {selectedDept && (
                  <>
                    {' '}
                    • <span className="font-bold">{selectedDept}</span>
                  </>
                )}{' '}
                • <span className="font-bold">{selectedYear}</span> •{' '}
                <span className="font-bold">Section {selectedSection}</span>
              </div>

              {/* CARD VIEW */}
              {viewMode === 'cards' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <div
                        key={student.id}
                        className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-purple-200 group"
                      >
                        <div className="h-2 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
                        <div className="p-5">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center text-lg font-bold shadow">
                              {student.name.charAt(0)}
                            </div>
                            <div>
                              <h3 className="font-bold text-gray-800">
                                {student.name}
                              </h3>
                              <p className="text-xs text-gray-500">
                                {student.roll}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2 mb-4 text-sm">
                            <div className="flex items-center gap-2 text-gray-600">
                              <span className="font-medium">📧</span>
                              <span className="truncate">{student.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <span className="font-medium">📱</span>
                              <span>{student.phone}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                              <div>
                                <span className="text-xs text-gray-500">
                                  GPA
                                </span>
                                <p className="font-bold text-purple-600">
                                  {student.gpa}
                                </p>
                              </div>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  student.status === 'Active'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-orange-100 text-orange-700'
                                }`}
                              >
                                {student.status}
                              </span>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-3 border-t border-gray-100">
                            <button className="flex-1 px-3 py-2 rounded-lg bg-purple-100 text-purple-600 text-sm font-medium hover:bg-purple-200 transition">
                              View Profile
                            </button>
                            <button className="flex-1 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition">
                              More
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full py-12 text-center">
                      <div className="text-6xl mb-3">🔍</div>
                      <p className="text-gray-500 font-medium">
                        No students found
                      </p>
                      <p className="text-gray-400 text-sm">
                        Try adjusting your search filters
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* TABLE VIEW */}
              {viewMode === 'table' && (
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                          <th className="px-6 py-4 text-left font-semibold">
                            Name
                          </th>
                          <th className="px-6 py-4 text-left font-semibold">
                            Roll No.
                          </th>
                          <th className="px-6 py-4 text-left font-semibold">
                            Email
                          </th>
                          <th className="px-6 py-4 text-left font-semibold">
                            Phone
                          </th>
                          <th className="px-6 py-4 text-center font-semibold">
                            GPA
                          </th>
                          <th className="px-6 py-4 text-center font-semibold">
                            Status
                          </th>
                          <th className="px-6 py-4 text-right font-semibold">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.length > 0 ? (
                          filteredStudents.map((student, idx) => (
                            <tr
                              key={student.id}
                              className={`border-t border-gray-200 hover:bg-purple-50 transition ${
                                idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                              }`}
                            >
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                                    {student.name.charAt(0)}
                                  </div>
                                  <span className="font-medium text-gray-800">
                                    {student.name}
                                  </span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-gray-600 font-mono">
                                {student.roll}
                              </td>
                              <td className="px-6 py-4 text-gray-600 text-xs">
                                {student.email}
                              </td>
                              <td className="px-6 py-4 text-gray-600">
                                {student.phone}
                              </td>
                              <td className="px-6 py-4 text-center">
                                <span className="font-bold text-purple-600">
                                  {student.gpa}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-center">
                                <span
                                  className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                                    student.status === 'Active'
                                      ? 'bg-green-100 text-green-700'
                                      : 'bg-orange-100 text-orange-700'
                                  }`}
                                >
                                  {student.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <button className="text-purple-600 hover:text-purple-700 font-medium text-xs hover:underline">
                                  View
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan="7"
                              className="px-6 py-12 text-center text-gray-500"
                            >
                              No students found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}

        {/* EMPTY STATE */}
        {!selectedCourse && !showFilterModal && (
          <div className="text-center py-20">
            <div className="text-8xl mb-4">🎓</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Ready to explore students?
            </h2>
            <p className="text-gray-500 mb-6">
              Apply filters to view the student list
            </p>
            <button
              onClick={() => setShowFilterModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
            >
              Open Filters
            </button>
          </div>
        )}
      </div>
      <NavBar
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>
  );
}

// import { useState } from "react";

// // Sample nested data
// const data = {
//   CSE: {
//     "1st": {
//       A: [
//         { name: "Aarav Sharma", roll: "CSE101", email: "aarav@gmail.com" },
//         { name: "Priya Singh", roll: "CSE102", email: "priya@gmail.com" }
//       ],
//       B: []
//     }
//   },
//   IT: {},
//   AIML: {},
//   ECE: {},
//   EE: {},
//   ME: {},
//   CE: {},
//   BCA: {},
//   BBA: {}
// };

// export default function StudentList() {
//   const [selectedDept, setSelectedDept] = useState(null);
//   const [selectedYear, setSelectedYear] = useState(null);
//   const [selectedSection, setSelectedSection] = useState(null);
//   const [search, setSearch] = useState("");

//   const students =
//     selectedDept && selectedYear && selectedSection
//       ? data[selectedDept]?.[selectedYear]?.[selectedSection] || []
//       : [];

//   const filteredStudents = students.filter((s) =>
//     s.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* SIDEBAR */}
//       <div className="w-64 bg-white border-r p-4">
//         <h2 className="text-lg font-semibold mb-4">Departments</h2>

//         {Object.keys(data).map((dept) => (
//           <div key={dept} className="mb-2">
//             <div
//               onClick={() => {
//                 setSelectedDept(dept);
//                 setSelectedYear(null);
//                 setSelectedSection(null);
//               }}
//               className={`cursor-pointer p-2 rounded-lg ${
//                 selectedDept === dept ? "bg-purple-100 text-purple-700" : "hover:bg-gray-100"
//               }`}
//             >
//               {dept}
//             </div>

//             {selectedDept === dept && (
//               <div className="ml-3 mt-1">
//                 {Object.keys(data[dept] || {}).map((year) => (
//                   <div key={year}>
//                     <div
//                       onClick={() => {
//                         setSelectedYear(year);
//                         setSelectedSection(null);
//                       }}
//                       className={`cursor-pointer p-2 text-sm rounded ${
//                         selectedYear === year ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
//                       }`}
//                     >
//                       {year} Year
//                     </div>

//                     {selectedYear === year && (
//                       <div className="ml-3">
//                         {Object.keys(data[dept][year] || {}).map((sec) => (
//                           <div
//                             key={sec}
//                             onClick={() => setSelectedSection(sec)}
//                             className={`cursor-pointer p-2 text-sm rounded ${
//                               selectedSection === sec
//                                 ? "bg-green-100 text-green-700"
//                                 : "hover:bg-gray-100"
//                             }`}
//                           >
//                             Section {sec}
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* MAIN CONTENT */}
//       <div className="flex-1 p-6 overflow-y-auto">
//         {/* TOP BAR */}
//         <div className="flex justify-between items-center mb-4">
//           <h1 className="text-2xl font-bold">Student List</h1>

//           <div className="flex gap-2">
//             <input
//               type="text"
//               placeholder="Search students..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="px-3 py-2 border rounded-lg"
//             />

//             <button className="px-3 py-2 bg-gray-200 rounded-lg">
//               ⚙️ Filter
//             </button>

//             <button className="px-3 py-2 bg-purple-600 text-white rounded-lg">
//               ➕ Add
//             </button>
//           </div>
//         </div>

//         {/* TABLE */}
//         <div className="bg-white rounded-xl shadow overflow-hidden">
//           <table className="w-full text-left">
//             <thead className="bg-gray-100 text-sm text-gray-600">
//               <tr>
//                 <th className="p-3">Student</th>
//                 <th className="p-3">Roll</th>
//                 <th className="p-3">Email</th>
//                 <th className="p-3">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredStudents.length > 0 ? (
//                 filteredStudents.map((student, i) => (
//                   <tr key={i} className="border-t hover:bg-gray-50">
//                     <td className="p-3 flex items-center gap-3">
//                       <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm">
//                         {student.name.charAt(0)}
//                       </div>
//                       {student.name}
//                     </td>
//                     <td className="p-3">{student.roll}</td>
//                     <td className="p-3">{student.email}</td>
//                     <td className="p-3 flex gap-2">
//                       <button className="text-blue-500 text-sm">View</button>
//                       <button className="text-green-500 text-sm">Edit</button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="4" className="p-4 text-center text-gray-400">
//                     No students found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import { ChevronRight } from "lucide-react";

// // Sample nested data (can be replaced with API later)
// const data = {
//   CSE: {
//     "1st": {
//       A: [
//         { name: "Aarav Sharma", roll: "CSE101", email: "aarav@gmail.com" },
//         { name: "Priya Singh", roll: "CSE102", email: "priya@gmail.com" }
//       ],
//       B: []
//     },
//     "2nd": { A: [], B: [] },
//     "3rd": { A: [], B: [] },
//     "4th": { A: [], B: [] }
//   },
//   IT: {},
//   AIML: {},
//   ECE: {},
//   EE: {},
//   ME: {},
//   CE: {},
//   BCA: {},
//   BBA: {}
// };

// export default function StudentList() {
//   const [openDept, setOpenDept] = useState(null);
//   const [openYear, setOpenYear] = useState(null);
//   const [openSection, setOpenSection] = useState(null);

//   return (
//     <div className="p-6 min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">
//         Student Directory
//       </h1>

//       <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200">
//         {Object.keys(data).map((dept) => (
//           <div key={dept} className="mb-2">

//             {/* Department */}
//             <div
//               onClick={() => {
//                 setOpenDept(openDept === dept ? null : dept);
//                 setOpenYear(null);
//                 setOpenSection(null);
//               }}
//               className={`flex items-center gap-3 cursor-pointer p-3 rounded-xl transition-all duration-200
//                 ${openDept === dept
//                   ? "bg-purple-50 text-purple-700 shadow-sm"
//                   : "hover:bg-gray-100 text-gray-700"}`}
//             >
//               <ChevronRight
//                 className={`transition-transform duration-300 ${openDept === dept ? "rotate-90 text-purple-600" : "text-gray-400"}`}
//               />
//               <span className="font-semibold tracking-wide">{dept}</span>
//             </div>

//             {/* Years */}
//             {openDept === dept && (
//               <div className="ml-6 mt-1 border-l border-gray-200 pl-4">
//                 {Object.keys(data[dept] || {}).map((year) => (
//                   <div key={year}>

//                     <div
//                       onClick={() => {
//                         setOpenYear(openYear === year ? null : year);
//                         setOpenSection(null);
//                       }}
//                       className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition
//                         ${openYear === year
//                           ? "bg-blue-50 text-blue-700"
//                           : "hover:bg-gray-100 text-gray-600"}`}
//                     >
//                       <ChevronRight
//                         className={`transition-transform duration-300 ${openYear === year ? "rotate-90 text-blue-600" : "text-gray-400"}`}
//                       />
//                       <span className="font-medium">{year} Year</span>
//                     </div>

//                     {/* Sections */}
//                     {openYear === year && (
//                       <div className="ml-6 mt-1 border-l border-gray-200 pl-4">
//                         {Object.keys(data[dept][year] || {}).map((sec) => (
//                           <div key={sec}>

//                             <div
//                               onClick={() =>
//                                 setOpenSection(openSection === sec ? null : sec)
//                               }
//                               className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition
//                                 ${openSection === sec
//                                   ? "bg-green-50 text-green-700"
//                                   : "hover:bg-gray-100 text-gray-600"}`}
//                             >
//                               <ChevronRight
//                                 className={`transition-transform duration-300 ${openSection === sec ? "rotate-90 text-green-600" : "text-gray-400"}`}
//                               />
//                               <span className="font-medium">Section {sec}</span>
//                             </div>

//                             {/* Students */}
//                             {openSection === sec && (
//                               <div className="ml-6 mt-2 bg-gray-50 rounded-xl p-4 border border-gray-200 shadow-sm">
//                                 {data[dept][year][sec]?.length > 0 ? (
//                                   data[dept][year][sec].map((student, i) => (
//                                     <div
//                                       key={i}
//                                       className="p-3 rounded-lg bg-white border border-gray-100 shadow-sm mb-2 last:mb-0 hover:shadow-md transition"
//                                     >
//                                       <p className="font-semibold text-gray-800">
//                                         {student.name}
//                                       </p>
//                                       <p className="text-sm text-gray-500 mt-1">
//                                         {student.roll} • {student.email}
//                                       </p>
//                                     </div>
//                                   ))
//                                 ) : (
//                                   <p className="text-gray-400 text-sm italic">
//                                     No students available
//                                   </p>
//                                 )}
//                               </div>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
