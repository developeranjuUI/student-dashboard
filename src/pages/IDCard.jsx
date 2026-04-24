import React from "react";
import NavBar from "./NavBar";
import logo from "../assets/logo.svg";

const IDCard = () => {
  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-[#f1f5f9] flex flex-col items-center pb-28">

      {/* ================= BLUE BACKGROUND WITH HEADER FLOATING ================= */}
      <div className="relative w-full">
        <div className="w-full h-48 bg-gradient-to-br from-blue-700 to-red-300 flex justify-center items-center relative">
          {/* GLOW EFFECTS */}
          <div className="absolute w-72 h-72 bg-white/10 blur-3xl top-[-60px] left-[-40px]" />
          <div className="absolute w-72 h-72 bg-white/10 blur-3xl bottom-[-60px] right-[-40px]" />

          {/* HEADER FLOATING OVER BLUE BACKGROUND - FULL WIDTH */}
          <div className="absolute top-4 left-0 right-0 bg-white shadow p-4 flex items-center gap-3 z-10 mx-auto">
            <img src={logo} alt="logo" className="w-12 h-12" />
            <div>
              <h2 className="font-bold text-gray-800 text-sm sm:text-lg">
                GOSSNER COLLEGE RANCHI
              </h2>
              <p className="text-xs text-gray-500">Estd. 1971</p>
            </div>
          </div>

          {/* PROFILE IMAGE 50-50 OVERLAP */}
           <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="profile"
              className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover"
            />
          </div>
        </div>
      </div>

      {/* ================= ID CARD ================= */}
      <div className="w-full max-w-sm bg-gray-100 rounded-2xl shadow-lg mt-15 pb-4 mb-8 relative z-10">

        {/* NAME + ID */}
        <div className="pt-4 px-5 text-center">
          <h2 className="text-xl font-bold text-blue-700 tracking-wide">
            ANKITA SHARMA
          </h2>
          <p className="text-gray-500 text-sm mt-1">Student ID</p>
          <p className="text-blue-700 font-semibold text-lg">3559538</p>
        </div>

        {/* DETAILS */}
        <div className="bg-gray-200 rounded-xl mx-4 mt-4 p-4 text-sm text-gray-700">
          <div className="grid grid-cols-2 gap-y-2">

            <span>Branch :</span>
            <span className="text-right">
              B.TECH IN COMPUTER SCIENCE AND ENGINEERING
            </span>

            <span>Semester :</span>
            <span className="text-right">SEM 5</span>

            <span>Session :</span>
            <span className="text-right">2023-2027</span>

            <span>Roll No :</span>
            <span className="text-right">2103840100020</span>

          </div>
        </div>

        {/* BARCODE */}
        <div className="mt-5 flex flex-col items-center">
          <div className="h-12 w-64 bg-black"></div>
          <p className="text-sm text-gray-600 mt-1">3559538</p>
        </div>

        {/* SIGNATURE */}
        <div className="mt-4 text-center">
          <img
            src="https://dummyimage.com/150x50/cccccc/000000&text=Signature"
            alt="signature"
            className="mx-auto"
          />
          <p className="text-xs text-gray-600 mt-1">
            Principal / Principal
          </p>
        </div>

      </div>

      <NavBar />
    </div>
  );
};

export default IDCard;