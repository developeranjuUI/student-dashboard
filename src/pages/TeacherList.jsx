import { useState } from 'react';
import { X, Filter, Search, Users, BookOpen, MapPin } from 'lucide-react';
import { FaHome, FaBell, FaUserCircle } from 'react-icons/fa';
import { MdOutlineEventAvailable } from 'react-icons/md';
import NavBar from '../pages/NavBar';

const subjects = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Computer Science',
  'English',
  'Electronics',
];

const generateTeachers = () => {
  const teacherNames = [
    { name: 'Riya Sharma', subjects: ['Mathematics', 'Physics'] },
    { name: 'Aman Verma', subjects: ['Computer Science'] },
    { name: 'Priya Gupta', subjects: ['Chemistry', 'Physics'] },
    { name: 'Vikram Singh', subjects: ['Computer Science', 'Electronics'] },
    { name: 'Neha Patel', subjects: ['Mathematics', 'English'] },
    { name: 'Rajesh Kumar', subjects: ['Electronics', 'Physics'] },
    { name: 'Anjali Verma', subjects: ['English', 'Mathematics'] },
    { name: 'Arjun Reddy', subjects: ['Chemistry', 'Computer Science'] },
    { name: 'Deepa Nair', subjects: ['Physics', 'Electronics'] },
    { name: 'Suresh Iyer', subjects: ['Mathematics', 'Chemistry'] },
  ];

  return teacherNames.map((t, i) => ({
    id: `T${i + 1}`,
    name: t.name,
    email: `${t.name.toLowerCase().replace(' ', '.')}@college.com`,
    phone: `+91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
    subjects: t.subjects,
    assignments: [
      `CSE - ${Math.floor(Math.random() * 4) + 1}${
        ['A', 'B'][Math.floor(Math.random() * 2)]
      }`,
      `IT - ${Math.floor(Math.random() * 4) + 1}${['A', 'B'][Math.floor(Math.random() * 2)]}`,
    ],
    experience: `${Math.floor(Math.random() * 15) + 1} years`,
    qualifications: ['B.Tech', 'M.Tech'][Math.floor(Math.random() * 2)],
  }));
};

const teachers = generateTeachers();

export default function TeacherList({ onBack }) {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showFilterModal, setShowFilterModal] = useState(true);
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

  const filteredTeachers = teachers.filter(
    (t) =>
      (!selectedSubject || t.subjects.includes(selectedSubject)) &&
      (t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.email.toLowerCase().includes(search.toLowerCase()) ||
        t.subjects.some((s) => s.toLowerCase().includes(search.toLowerCase())))
  );

  const handleApplyFilter = () => {
    if (selectedSubject) {
      setShowFilterModal(false);
    }
  };

  const handleResetFilter = () => {
    setSelectedSubject(null);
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
                ← Admin
              </button>
            )}
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow">
              <Users size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Teacher Directory
              </h1>
              <p className="text-xs text-gray-500">
                {selectedSubject && `Filtered by: ${selectedSubject}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {selectedSubject && (
              <button
                onClick={handleResetFilter}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition flex items-center gap-2"
              >
                <X size={16} /> Change Filter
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
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Filter size={28} />
                  <div>
                    <h2 className="text-2xl font-bold">Filter Teachers</h2>
                    <p className="text-purple-100 text-sm">
                      Select a subject to view teachers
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

              <div className="p-8 space-y-6">
                {/* SUBJECT SELECTION */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-purple-600" />
                    Select Subject
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {subjects.map((subject) => (
                      <button
                        key={subject}
                        onClick={() => {
                          setSelectedSubject(subject);
                        }}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 text-left font-medium ${
                          selectedSubject === subject
                            ? 'border-purple-600 bg-purple-50 text-purple-600 shadow-lg'
                            : 'border-gray-200 hover:border-purple-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleApplyFilter}
                    disabled={!selectedSubject}
                    className="flex-1 py-3 px-6 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Apply Filter & View Teachers
                  </button>
                </div>

                <p className="text-center text-sm text-gray-500">
                  💡 Select a subject to view assigned teachers
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TEACHER LIST - Only show if filters applied */}
        {selectedSubject && (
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
                  placeholder="Search by name, email, or subject..."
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
              <span className="font-bold">{filteredTeachers.length}</span>{' '}
              teachers for <span className="font-bold">{selectedSubject}</span>
            </div>

            {/* CARD VIEW */}
            {viewMode === 'cards' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTeachers.length > 0 ? (
                  filteredTeachers.map((teacher) => (
                    <div
                      key={teacher.id}
                      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-purple-200"
                    >
                      <div className="h-2 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
                      <div className="p-5">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center text-lg font-bold shadow">
                            {teacher.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-800">
                              {teacher.name}
                            </h3>
                            <p className="text-xs text-gray-500">
                              {teacher.qualifications}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2 mb-4 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <span className="font-medium">📧</span>
                            <span className="truncate">{teacher.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <span className="font-medium">📱</span>
                            <span>{teacher.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <span className="font-medium">👨‍🏫</span>
                            <span>{teacher.experience}</span>
                          </div>
                          <div className="pt-2 border-t border-gray-100">
                            <p className="text-xs text-gray-500 font-medium mb-1">
                              Subjects:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {teacher.subjects.map((subject) => (
                                <span
                                  key={subject}
                                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    selectedSubject === subject
                                      ? 'bg-purple-100 text-purple-700'
                                      : 'bg-gray-100 text-gray-700'
                                  }`}
                                >
                                  {subject}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="pt-2 border-t border-gray-100">
                            <p className="text-xs text-gray-500 font-medium mb-1">
                              Assignments:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {teacher.assignments.map((assign, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700"
                                >
                                  {assign}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-3 border-t border-gray-100">
                          <button className="flex-1 px-3 py-2 rounded-lg bg-purple-100 text-purple-600 text-sm font-medium hover:bg-purple-200 transition">
                            View Profile
                          </button>
                          <button className="flex-1 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition">
                            Contact
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-12 text-center">
                    <div className="text-6xl mb-3">🔍</div>
                    <p className="text-gray-500 font-medium">
                      No teachers found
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
                          Email
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Phone
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Subjects
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Experience
                        </th>
                        <th className="px-6 py-4 text-right font-semibold">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTeachers.length > 0 ? (
                        filteredTeachers.map((teacher, idx) => (
                          <tr
                            key={teacher.id}
                            className={`border-t border-gray-200 hover:bg-purple-50 transition ${
                              idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                            }`}
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                                  {teacher.name.charAt(0)}
                                </div>
                                <span className="font-medium text-gray-800">
                                  {teacher.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-gray-600 text-xs">
                              {teacher.email}
                            </td>
                            <td className="px-6 py-4 text-gray-600">
                              {teacher.phone}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-wrap gap-1">
                                {teacher.subjects.map((subject) => (
                                  <span
                                    key={subject}
                                    className={`px-2 py-0.5 rounded text-xs font-medium ${
                                      selectedSubject === subject
                                        ? 'bg-purple-100 text-purple-700'
                                        : 'bg-gray-100 text-gray-700'
                                    }`}
                                  >
                                    {subject}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-gray-600 font-medium">
                              {teacher.experience}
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
                            colSpan="6"
                            className="px-6 py-12 text-center text-gray-500"
                          >
                            No teachers found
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
        {!selectedSubject && !showFilterModal && (
          <div className="text-center py-20">
            <div className="text-8xl mb-4">🎓</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Ready to explore teachers?
            </h2>
            <p className="text-gray-500 mb-6">
              Apply filters to view the teacher list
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
