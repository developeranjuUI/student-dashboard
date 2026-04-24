import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaHome, FaBell, FaUserCircle } from "react-icons/fa";
import { MdOutlineEventAvailable } from "react-icons/md";

const navItems = [
  { id: "home", label: "Home", icon: <FaHome className="text-xl" /> },
  {
    id: "alerts",
    label: "Alerts",
    icon: <FaBell className="text-xl" />,
    badge: true,
  },
  { id: "spacer", spacer: true },
  {
    id: "attendance",
    label: "Attendance",
    icon: <MdOutlineEventAvailable className="text-xl" />,
  },
  { id: "profile", label: "Profile", icon: <FaUserCircle className="text-xl" /> },
];

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ ACTIVE TAB BASED ON ROUTE
  const getActiveTab = () => {
    if (location.pathname === "/student") return "home";
    if (location.pathname === "/alerts") return "alerts";
    if (location.pathname === "/attendance") return "attendance";
    if (location.pathname === "/profile") return "profile";
    if (location.pathname === "/idcard") return "central";
    return "home";
  };

  const activeTab = getActiveTab();

  // ✅ NAVIGATION HANDLER
  const handleTabClick = (id) => {
    if (id === "home") navigate("/student");
    if (id === "alerts") navigate("/alerts");
    if (id === "attendance") navigate("/attendance");
    if (id === "profile") navigate("/profile");
  };

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg z-50">
      <div className="grid grid-cols-5 items-center gap-1 py-3 relative px-4">
        {navItems.map((item) =>
          item.spacer ? (
            <div key="spacer" />
          ) : (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabClick(item.id)}
              className={`flex flex-col items-center justify-center py-2 rounded-xl transition ${
                activeTab === item.id
                  ? "text-blue-600 bg-blue-50"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              <div className="relative">
                {item.icon}
                {item.badge && (
                  <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full" />
                )}
              </div>
              <span className="text-[10px] mt-1">{item.label}</span>
            </button>
          )
        )}

        {/* ✅ CENTER ID CARD BUTTON */}
        <button
          type="button"
          onClick={() => navigate("/idcard")}
          className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white p-4 rounded-full shadow-lg border-4 border-white transition ${
            activeTab === "central" ? "ring-2 ring-blue-200" : ""
          }`}
        >
          <FaUserCircle className="text-2xl" />
        </button>
      </div>
    </div>
  );
};

export default NavBar;

