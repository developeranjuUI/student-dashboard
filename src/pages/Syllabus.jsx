import React, { useState, useEffect } from "react";
import { FaTimes, FaBookOpen, FaGraduationCap } from "react-icons/fa";
import NavBar from "./NavBar";

const subjects = [
  { name: "Data Structures", code: "CS301", teacher: "Ms. Sharma", progress: 80, modules: [
      { name: "Module 1: Arrays", topics: ["Introduction", "Operations", "Problems"] },
      { name: "Module 2: Linked List", topics: ["Singly LL", "Doubly LL", "Circular LL"] },
    ] 
  },
  { name: "DBMS", code: "CS302", teacher: "Mr. Das", progress: 60, modules: [
      { name: "Module 1: ER Model", topics: ["Entities", "Attributes", "Relationships"] },
      { name: "Module 2: SQL", topics: ["Queries", "Joins", "Normalization"] },
    ] 
  },
  { name: "Operating System", code: "CS303", teacher: "Mrs. Iyer", progress: 25, modules: [
      { name: "Module 1: Process", topics: ["States", "Scheduling", "Deadlocks"] },
    ] 
  },
  { name: "Theory of Computation", code: "CS304", teacher: "Mr. Roy", progress: 10, modules: [
      { name: "Module 1: Automata", topics: ["DFA", "NFA", "Regex"] },
    ] 
  },
];

const Syllabus = () => {
  const [activeSubject, setActiveSubject] = useState(null);
  const [activeModule, setActiveModule] = useState(null);

  useEffect(() => {
    if (activeSubject !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [activeSubject]);

  const getProgressColor = (percent) => {
    if (percent > 75) return "bg-emerald-500";
    if (percent > 30) return "bg-blue-500";
    return "bg-amber-500";
  };

  return (
   <div className="min-h-screen w-full bg-[#F8FAFC] font-sans text-slate-900">
      
      <div className="max-w-7xl mx-auto p-4 sm:p-8 pb-44">
        
        {/* ================= HEADER ================= */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Syllabus <span className="text-blue-600">Module</span>
          </h1>
          <div className="flex items-center gap-2 mt-1 text-slate-500">
            <FaGraduationCap />
            <p className="text-sm font-medium">B.Tech CSE — Semester 5</p>
          </div>
        </div>

        {/* ================= PREMIUM PROGRESS HERO ================= */}
        <div className="relative bg-slate-900 border border-slate-800 shadow-2xl rounded-[2.5rem] p-4 mb-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-[60px] -ml-10 -mb-10" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-2">
                <span className="flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span className="text-[10px] font-black text-blue-300 uppercase tracking-[0.2em]">Syllabus Tracker</span>
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight leading-tight">
                Hi, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Ankita</span>
              </h2>
              <p className="text-slate-400 mt-0.5 text-xs font-medium">
                You've mastered nearly half of your <span className="text-white font-bold">Semester 5</span> targets.
              </p>

              <div className="flex gap-3 mt-3 justify-center md:justify-start">
                <div className="bg-white/5 border border-white/10 p-2 px-4 rounded-2xl">
                  <p className="text-[9px] font-bold text-slate-500 uppercase">GPA</p>
                  <p className="text-lg font-black text-emerald-400">7.8</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-2 px-4 rounded-2xl">
                  <p className="text-[9px] font-bold text-slate-500 uppercase">Load</p>
                  <p className="text-lg font-black text-blue-400">04 Sub</p>
                </div>
              </div>
            </div>

            <div className="relative shrink-0">
              <div className="relative w-28 h-28">
                <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl animate-pulse" />
                <svg className="relative w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" stroke="#697994" strokeWidth="10" fill="none" />
                  <circle
                    cx="50" cy="50" r="44" stroke="url(#neonGrad)" strokeWidth="10" fill="none"
                    strokeDasharray="276.5" strokeDashoffset={276.5 - (276.5 * 48) / 100}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-white">48<span className="text-xs text-blue-400">%</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SUBJECT GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((sub, index) => (
            <div
              key={index}
              onClick={() => { setActiveSubject(index); setActiveModule(null); }}
              className="group relative p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-1.5 h-full ${getProgressColor(sub.progress)}`} />
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg text-slate-800">{sub.name}</h3>
                <FaBookOpen className="text-slate-200 group-hover:text-blue-200 transition-colors" />
              </div>
              <p className="text-sm text-slate-500 mb-6">{sub.teacher}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-slate-400">
                  <span>Progress</span>
                  <span>{sub.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`${getProgressColor(sub.progress)} h-full transition-all duration-700`} style={{ width: `${sub.progress}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {activeSubject !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setActiveSubject(null)} />
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50/50">
              <div>
                <h2 className="text-xl font-extrabold text-slate-800">{subjects[activeSubject].name}</h2>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{subjects[activeSubject].code}</p>
              </div>
              <button onClick={() => setActiveSubject(null)} className="p-2 bg-white rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors"><FaTimes /></button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-4">
              {subjects[activeSubject].modules.map((mod, i) => (
                <div key={i} className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                  <div 
                    onClick={() => setActiveModule(activeModule === i ? null : i)} 
                    className={`p-5 flex justify-between items-center cursor-pointer transition-all ${activeModule === i ? 'bg-blue-600 text-white' : 'bg-white hover:bg-slate-50'}`}
                  >
                    <span className="font-bold">{mod.name}</span>
                    <span className="text-xl font-light">{activeModule === i ? '−' : '+'}</span>
                  </div>
                  
                  {activeModule === i && (
                    <div className="p-6 bg-white animate-in slide-in-from-top-2">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Learning Objectives</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {mod.topics.map((topic, t) => (
                          <div key={t} className="flex items-center p-3 rounded-xl bg-slate-50 border border-slate-100 group hover:border-blue-200 hover:bg-blue-50 transition-all">
                            <div className="w-6 h-6 shrink-0 flex items-center justify-center rounded-md bg-white border text-[10px] font-black text-blue-600 shadow-sm">
                              {t + 1}
                            </div>
                            <span className="ml-3 text-sm font-semibold text-slate-600">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <NavBar />
    </div>
  );
};

export default Syllabus;