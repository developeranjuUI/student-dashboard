import React, { useState } from "react";
import {
  FaPaperPlane,
  FaWhatsapp,
  FaEnvelope,
  FaUpload,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import NavBar from "./NavBar";

const LeavePage = () => {
  const [fileName, setFileName] = useState("No file attached");
  const [activeIndex, setActiveIndex] = useState(null);
  const [filter, setFilter] = useState("All");

  // ✅ NEW STATE FOR HISTORY (dynamic)
  const [history, setHistory] = useState([
    {
      date: "12 Sep",
      reason: "Medical Leave",
      status: "Approved",
      to: "Class Teacher",
      from: "10 Sep",
      toDate: "12 Sep",
    },
    {
      date: "5 Sep",
      reason: "Family Function",
      status: "Pending",
      to: "HOD",
      from: "6 Sep",
      toDate: "7 Sep",
    },
    {
      date: "28 Aug",
      reason: "Sick Leave",
      status: "Denied",
      to: "Class Teacher",
      from: "28 Aug",
      toDate: "29 Aug",
    },
  ]);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    }
  };

  // ✅ SUBMIT LOGIC (ONLY ADDITION)
  const handleSubmit = () => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });

    const newLeave = {
      date: formattedDate,
      reason: "New Leave Application",
      status: "Pending",
      to: "Authority",
      from: "—",
      toDate: "—",
    };

    setHistory([newLeave, ...history]);

    alert("Leave Submitted Successfully!");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-600";
      case "Pending":
        return "bg-yellow-100 text-yellow-600";
      case "Denied":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100";
    }
  };

  const filteredHistory =
    filter === "All"
      ? history
      : history.filter((item) => item.status === filter);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 overflow-y-auto mb-20">
      <div className="max-w-7xl mx-auto p-4 sm:p-8 pb-44">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold">
            Leave <span className="text-blue-600">Management</span>
          </h1>
          <p className="text-sm text-gray-500">
            Apply & track your leaves efficiently
          </p>
        </div>

        {/* HERO TRACKER */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-400 text-white rounded-2xl p-4 shadow">
            <p className="text-sm opacity-80">Applied</p>
            <h2 className="text-2xl font-bold">12</h2>
          </div>

          <div className="bg-yellow-300 text-white rounded-2xl p-4 shadow">
            <p className="text-sm opacity-80">Pending</p>
            <h2 className="text-2xl font-bold">3</h2>
          </div>

          <div className="bg-green-400 text-white rounded-2xl p-4 shadow">
            <p className="text-sm opacity-80">Approved</p>
            <h2 className="text-2xl font-bold">8</h2>
          </div>

          <div className="bg-red-400 text-white rounded-2xl p-4 shadow">
            <p className="text-sm opacity-80">Denied</p>
            <h2 className="text-2xl font-bold">1</h2>
          </div>
        </div>

        {/* MAIN */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white rounded-2xl shadow p-6">

          {/* TEMPLATE */}
          <div className="bg-white rounded-2xl shadow p-5 h-fit self-start">
            <h2 className="text-lg font-semibold text-blue-600 mb-4">
              Leave Application
            </h2>

            <div className="space-y-3 text-sm">
              <div className="text-sm leading-7 text-gray-700 space-y-4 bg-blue-50 p-4 rounded-lg border border-gray-200">

                <div>
                  <p>To,</p>
                  <input type="text" className="border-b w-full" />
                </div>

                <p>
                  Date: <input type="date" className="border-b" />
                </p>

                <p>
                  Subject: <input type="text" className="border-b w-60" />
                </p>

                <p>Respected Sir/Madam,</p>

                <p>
                  I am <input className="border-b w-28" /> Roll No{" "}
                  <input className="border-b w-20" /> from{" "}
                  <input className="border-b w-32" /> Department,{" "}
                  <input className="border-b w-20" /> Year.
                </p>

                <p>
                  I request leave from <input type="date" className="border-b" /> to{" "}
                  <input type="date" className="border-b" /> due to{" "}
                  <input className="border-b w-32" />.
                </p>

                <p>Kindly grant me leave.</p>

                <p>Yours sincerely,</p>
                <input className="border-b w-32" />
              </div>

              {/* FILE */}
              <label className="flex items-center justify-center gap-2 border border-dashed rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                <FaUpload />
                <span>{fileName}</span>
                <input type="file" onChange={handleFileChange} className="hidden" />
              </label>

              {/* BUTTONS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  onClick={handleSubmit}  // ✅ ONLY CHANGE HERE
                  className="bg-blue-600 text-white p-2 rounded-lg flex justify-center items-center gap-2"
                >
                  <FaPaperPlane /> Submit
                </button>
                <button className="bg-green-500 text-white p-2 rounded-lg flex justify-center items-center gap-2">
                  <FaWhatsapp /> WhatsApp
                </button>
                <button className="bg-gray-800 text-white p-2 rounded-lg flex justify-center items-center gap-2">
                  <FaEnvelope /> Email
                </button>
              </div>
            </div>
          </div>

          {/* HISTORY */}
          <div className="rounded-xl shadow p-5 w-full h-fit self-start">

            <h2 className="text-lg font-semibold text-blue-600 mb-4">
              Leave History
            </h2>

            {/* FILTER */}
            <div className="flex gap-2 mb-3">
              {["All", "Approved", "Pending", "Denied"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1 text-xs rounded-full ${
                    filter === tab
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* LIST */}
            <div className="space-y-3">
              {filteredHistory.map((item, i) => (
                <div key={i} className="border rounded-xl bg-blue-50">

                  <div
                    onClick={() =>
                      setActiveIndex(activeIndex === i ? null : i)
                    }
                    className="flex justify-between items-center p-3 cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium">{item.reason}</p>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                      {activeIndex === i ? <FaChevronUp /> : <FaChevronDown />}
                    </div>
                  </div>

                  {activeIndex === i && (
                    <div className="px-4 pb-3 text-xs text-gray-600 space-y-1">
                      <p><strong>Applied To:</strong> {item.to}</p>
                      <p><strong>From:</strong> {item.from}</p>
                      <p><strong>To:</strong> {item.toDate}</p>
                      <p><strong>Reason:</strong> {item.reason}</p>
                    </div>
                  )}
                </div>
              ))}

              <button className="text-xs text-blue-600 hover:underline">
                View All
              </button>
            </div>
          </div>
        </div>
      </div>

      <NavBar />
    </div>
  );
};

export default LeavePage;