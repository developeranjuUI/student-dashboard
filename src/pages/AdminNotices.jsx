import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  Clock4,
  Edit3,
  Trash2,
  Pin,
  PauseCircle,
  Send,
  Eye,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Upload,
  ShieldAlert,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import NavBar from '../pages/NavBar';

const INITIAL_NOTICES = [
  {
    id: 'n-1',
    title: 'Exam Schedule Announcement',
    description:
      'Final exam dates for the spring term are live. Please review the schedule and contact your advisor if there is a conflict.',
    audience: ['Students', 'Teachers'],
    department: 'Exams Office',
    priority: 'Important',
    category: 'Exams',
    status: 'Active',
    postedDate: '2026-04-14',
    expiryDate: '2026-05-05',
    unread: 18,
    seen: 121,
    total: 150,
    pinned: true,
    views: 320,
  },
  {
    id: 'n-2',
    title: 'Holiday Notice: Eid al-Fitr',
    description:
      'Campus will be closed on Thursday and Friday for Eid celebrations. Normal operations resume on Monday.',
    audience: ['Students', 'Teachers', 'Department'],
    department: 'Administration',
    priority: 'Normal',
    category: 'Holidays',
    status: 'Scheduled',
    postedDate: '2026-04-22',
    expiryDate: '2026-04-25',
    unread: 6,
    seen: 80,
    total: 200,
    pinned: false,
    views: 160,
  },
  {
    id: 'n-3',
    title: 'Safety Alert: Lab Equipment',
    description:
      'Please do not use the B3 lab equipment until calibration is complete. Safety guidelines are posted outside the lab.',
    audience: ['Teachers', 'Department'],
    department: 'Lab Services',
    priority: 'Urgent',
    category: 'Alerts',
    status: 'Active',
    postedDate: '2026-04-18',
    expiryDate: '2026-04-21',
    unread: 42,
    seen: 58,
    total: 100,
    pinned: false,
    views: 245,
  },
  {
    id: 'n-4',
    title: 'Library Access Update',
    description:
      'The library will offer extended hours for revision week. Study halls and quiet areas will remain available until 10pm.',
    audience: ['Students'],
    department: 'Library',
    priority: 'Normal',
    category: 'Academic',
    status: 'Expired',
    postedDate: '2026-03-12',
    expiryDate: '2026-03-20',
    unread: 0,
    seen: 202,
    total: 202,
    pinned: false,
    views: 412,
  },
];

const PRIORITY_STYLES = {
  Urgent: 'bg-red-100 text-red-700',
  Important: 'bg-amber-100 text-amber-700',
  Normal: 'bg-slate-100 text-slate-700',
};

const STATUS_STYLES = {
  Active: 'bg-emerald-100 text-emerald-700',
  Scheduled: 'bg-blue-100 text-blue-700',
  Expired: 'bg-slate-100 text-slate-600',
};

const audienceOptions = ['Students', 'Teachers', 'Department', 'Class/Section'];
const priorityOptions = ['Normal', 'Important', 'Urgent'];
const statusOptions = ['Active', 'Scheduled', 'Expired'];

const iconForCategory = {
  Exams: BookOpen,
  Events: Bell,
  Holidays: Sparkles,
  Alerts: ShieldAlert,
  Academic: BookOpen,
};

function AdminNotices() {
  const [searchQuery, setSearchQuery] = useState('');
  const [audienceFilter, setAudienceFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [draftAudienceFilter, setDraftAudienceFilter] = useState('');
  const [draftDepartmentFilter, setDraftDepartmentFilter] = useState('');
  const [draftPriorityFilter, setDraftPriorityFilter] = useState('');
  const [draftStatusFilter, setDraftStatusFilter] = useState('');
  const [draftFromDate, setDraftFromDate] = useState('');
  const [draftToDate, setDraftToDate] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    audience: [],
    priority: 'Normal',
    attachment: null,
    scheduleMode: 'now',
    scheduleAt: '',
    expiryDate: '',
  });
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [noticePage, setNoticePage] = useState(0);
  const noticeListRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!draftSaved) return;
    const timer = window.setTimeout(() => setDraftSaved(false), 1200);
    return () => window.clearTimeout(timer);
  }, [draftSaved]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 1800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const summary = useMemo(() => {
    const active = notices.filter(
      (notice) => notice.status === 'Active'
    ).length;
    const scheduled = notices.filter(
      (notice) => notice.status === 'Scheduled'
    ).length;
    const expired = notices.filter(
      (notice) => notice.status === 'Expired'
    ).length;
    const unreadTotal = notices.reduce((sum, notice) => sum + notice.unread, 0);
    const total = notices.reduce((sum, notice) => sum + notice.total, 0);
    const unreadRatio = total ? Math.round((unreadTotal / total) * 100) : 0;
    return { active, scheduled, expired, unreadRatio };
  }, [notices]);

  const filteredNotices = useMemo(() => {
    return [...notices]
      .filter((notice) => {
        if (
          searchQuery &&
          !notice.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !notice.description.toLowerCase().includes(searchQuery.toLowerCase())
        ) {
          return false;
        }
        if (audienceFilter && !notice.audience.includes(audienceFilter)) {
          return false;
        }
        if (priorityFilter && notice.priority !== priorityFilter) {
          return false;
        }
        if (
          departmentFilter &&
          !notice.department
            .toLowerCase()
            .includes(departmentFilter.toLowerCase())
        ) {
          return false;
        }
        if (statusFilter && notice.status !== statusFilter) {
          return false;
        }
        if (fromDate && new Date(notice.postedDate) < new Date(fromDate)) {
          return false;
        }
        if (toDate && new Date(notice.postedDate) > new Date(toDate)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1));
  }, [
    notices,
    searchQuery,
    audienceFilter,
    priorityFilter,
    statusFilter,
    fromDate,
    toDate,
  ]);

  const setField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'title' || field === 'description') {
      setDraftSaved(true);
    }
  };

  const toggleAudience = (option) => {
    setFormData((prev) => {
      const audience = prev.audience.includes(option)
        ? prev.audience.filter((item) => item !== option)
        : [...prev.audience, option];
      return { ...prev, audience };
    });
    setDraftSaved(true);
  };

  const selectAllAudience = () => {
    const allSelected = audienceOptions.every((option) =>
      formData.audience.includes(option)
    );
    setFormData((prev) => ({
      ...prev,
      audience: allSelected ? [] : [...audienceOptions],
    }));
    setDraftSaved(true);
  };

  const confirmFilters = () => {
    setAudienceFilter(draftAudienceFilter);
    setDepartmentFilter(draftDepartmentFilter);
    setPriorityFilter(draftPriorityFilter);
    setStatusFilter(draftStatusFilter);
    setFromDate(draftFromDate);
    setToDate(draftToDate);
    noticeListRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const resetFilters = () => {
    setDraftAudienceFilter('');
    setDraftDepartmentFilter('');
    setDraftPriorityFilter('');
    setDraftStatusFilter('');
    setDraftFromDate('');
    setDraftToDate('');
    setAudienceFilter('');
    setDepartmentFilter('');
    setPriorityFilter('');
    setStatusFilter('');
    setFromDate('');
    setToDate('');
  };

  useEffect(() => {
    const pageCount = Math.max(1, Math.ceil(filteredNotices.length / 2));
    if (noticePage >= pageCount) {
      setNoticePage(pageCount - 1);
    }
  }, [filteredNotices, noticePage]);

  const pageCount = Math.max(1, Math.ceil(filteredNotices.length / 2));
  const pageNotices = useMemo(
    () => filteredNotices.slice(noticePage * 2, noticePage * 2 + 2),
    [filteredNotices, noticePage]
  );

  const prevPage = () => {
    setNoticePage((current) => Math.max(0, current - 1));
  };

  const nextPage = () => {
    setNoticePage((current) => Math.min(pageCount - 1, current + 1));
  };

const [fileName, setFileName] = useState("No file chosen");

const handleAttachment = (event) => {
  const file = event.target.files?.[0] || null;
  setFormData((prev) => ({ ...prev, attachment: file }));
  setFileName(file ? file.name : "No file chosen");

  if (file) {
    setDraftSaved(true);
  }
};

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      audience: [],
      priority: 'Normal',
      attachment: null,
      scheduleMode: 'now',
      scheduleAt: '',
      expiryDate: '',
    });
  };
  

  const handlePublish = () => {
    const now = new Date();
    const newNotice = {
      id: `n-${notices.length + 1}`,
      title: formData.title || 'New Notice',
      description: formData.description || 'No description provided.',
      audience: formData.audience.length ? formData.audience : ['Students'],
      priority: formData.priority,
      category: 'Events',
      status: formData.scheduleMode === 'later' ? 'Scheduled' : 'Active',
      postedDate:
        formData.scheduleMode === 'later'
          ? formData.scheduleAt
            ? formData.scheduleAt.slice(0, 10)
            : now.toISOString().slice(0, 10)
          : now.toISOString().slice(0, 10),
      expiryDate: formData.expiryDate || '2026-06-01',
      unread: 2,
      seen: 10,
      total: 50,
      pinned: false,
      views: 28,
    };

    setNotices((prev) => [newNotice, ...prev]);
    setToastMessage('Notice published successfully');
    resetForm();
  };

  const handleSchedule = () => {
    if (!formData.scheduleAt) {
      setToastMessage('Please select a schedule date.');
      return;
    }
    setField('scheduleMode', 'later');
    setToastMessage('Notice scheduled successfully');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-28">
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
              >
                ←
              </button>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow">
                  <Bell className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-md uppercase tracking-[0.32em] text-indigo-600">
                    Admin notices
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">
              Manage announcements with clarity
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">
              Create, schedule, and monitor notice engagement across students,
              teachers, and departments.
            </p>
          </div>
          <div className="rounded-3xl bg-white px-5 py-4 shadow-sm ring-1 ring-slate-200">
            <div className="flex flex-wrap gap-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-2 text-slate-900">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />{' '}
                {summary.active} Active
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-2 text-slate-900">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />{' '}
                {summary.scheduled} Scheduled
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-200 px-3 py-2 text-slate-900">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />{' '}
                {summary.expired} Expired
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-2 text-slate-900">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />{' '}
                {summary.unreadRatio}% Unread
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-12">
          <section className="col-span-12 xl:col-span-5 flex flex-col self-start rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
  
              {/* HEADER */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-indigo-600">
                    Create notice
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-900">
                    Build a notice
                  </h2>
                </div>
                <Bell className="h-6 w-6 text-indigo-600" />
              </div>

              <div className="mt-6 space-y-6">

                {/* TITLE + DESCRIPTION */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setField('title', e.target.value)}
                      placeholder="Notice title"
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-400 focus:bg-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setField('description', e.target.value)}
                      placeholder="What should recipients know?"
                      rows={4}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-400 focus:bg-white outline-none"
                    />
                  </div>
                </div>

                {/* AUDIENCE */}
                <div>
                  <label className="text-sm font-medium text-slate-700">Audience</label>
                  <div className="mt-3 space-y-3">
                    <button
                      type="button"
                      onClick={selectAllAudience}
                      className="rounded-xl bg-slate-100 px-4 py-2 text-sm text-slate-700 hover:bg-slate-200"
                    >
                      {audienceOptions.every((o) => formData.audience.includes(o))
                        ? 'Clear all'
                        : 'Select all'}
                    </button>

                    <div className="flex flex-wrap gap-2">
                      {audienceOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleAudience(option)}
                          className={`px-4 py-2 rounded-xl text-sm border transition ${
                            formData.audience.includes(option)
                              ? 'bg-indigo-50 text-indigo-700 border-indigo-400'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PRIORITY + ATTACHMENT */}
                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label className="text-sm font-medium text-slate-700">Priority</label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setField('priority', e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-400 focus:bg-white outline-none"
                    >
                      {priorityOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Attachment</label>
                    <div className="mt-2 flex flex-col gap-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4">
                      <label className="cursor-pointer w-fit rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition">
                        Choose File
                        <input
                          type="file"
                          onChange={handleAttachment}
                          className="hidden"
                        />
                      </label>
                      <span className="text-xs text-slate-500">{fileName}</span>
                    </div>
                  </div>
                </div>

                {/* SCHEDULE + EXPIRY */}
                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label className="text-sm font-medium text-slate-700">Schedule</label>
                    <div className="mt-2 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="radio"
                          checked={formData.scheduleMode === 'now'}
                          onChange={() => setField('scheduleMode', 'now')}
                          className="accent-indigo-600"
                        />
                        Post now
                      </label>

                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="radio"
                          checked={formData.scheduleMode === 'later'}
                          onChange={() => setField('scheduleMode', 'later')}
                          className="accent-indigo-600"
                        />
                        Schedule later
                      </label>

                      <input
                        type="datetime-local"
                        value={formData.scheduleAt}
                        onChange={(e) => setField('scheduleAt', e.target.value)}
                        disabled={formData.scheduleMode !== 'later'}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Expiry date</label>
                    <input
                      type="date"
                      value={formData.expiryDate}
                      onChange={(e) => setField('expiryDate', e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-400 focus:bg-white outline-none"
                    />
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col gap-3 pt-4 border-t border-slate-200 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-slate-500">
                    {draftSaved ? 'Draft saved' : 'Auto-saves as you type'}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={handleSchedule}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-sm hover:bg-slate-50"
                    >
                      Schedule
                    </button>

                    <button
                      onClick={handlePublish}
                      className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-700"
                    >
                      Publish
                    </button>
                  </div>
                </div>

              </div>
          </section>
          

          <div className="col-span-12 xl:col-span-7 flex h-full flex-col gap-4">
            <aside className="rounded-3xl bg-white p-6 shadow-sm shrink-0">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Manage & filter
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-900">
                    Search notices
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl bg-indigo-50 px-4 py-2 text-sm text-indigo-700">
                  <Search className="h-4 w-4" /> Quick filter
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <div className="col-span-2 xl:col-span-3">
                  <label className="text-sm font-medium text-slate-700">
                    Search title or keyword
                  </label>
                  <div className="mt-2 flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <Search className="h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder="Search notices"
                      className="ml-3 w-full bg-transparent text-sm text-slate-900 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Audience
                  </label>
                  <select
                    value={draftAudienceFilter}
                    onChange={(event) =>
                      setDraftAudienceFilter(event.target.value)
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white"
                  >
                    <option value="">All audiences</option>
                    {audienceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Department
                  </label>
                  <input
                    type="text"
                    value={draftDepartmentFilter}
                    onChange={(event) =>
                      setDraftDepartmentFilter(event.target.value)
                    }
                    placeholder="e.g. Science"
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Priority
                  </label>
                  <select
                    value={draftPriorityFilter}
                    onChange={(event) =>
                      setDraftPriorityFilter(event.target.value)
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white"
                  >
                    <option value="">All priorities</option>
                    {priorityOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Status
                  </label>
                  <select
                    value={draftStatusFilter}
                    onChange={(event) =>
                      setDraftStatusFilter(event.target.value)
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white"
                  >
                    <option value="">All statuses</option>
                    {statusOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 xl:col-span-1">
                  <label className="text-sm font-medium text-slate-700">
                    From
                  </label>
                  <input
                    type="date"
                    value={draftFromDate}
                    onChange={(event) => setDraftFromDate(event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white"
                  />
                </div>

                <div className="sm:col-span-2 xl:col-span-1">
                  <label className="text-sm font-medium text-slate-700">
                    To
                  </label>
                  <input
                    type="date"
                    value={draftToDate}
                    onChange={(event) => setDraftToDate(event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-slate-50 px-5 py-4 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Clock4 className="h-4 w-4 text-slate-400" />
                  <span>
                    Click confirm to apply filters and jump to the notices
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={confirmFilters}
                    className="rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Confirm filters
                  </button>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            </aside>

            <section
              ref={noticeListRef}
              className="rounded-3xl bg-white p-6 shadow-sm flex-1"
            >
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Notice feed
                  </p>
                  {/* <h2 className="mt-2 text-xl font-semibold text-slate-900">
                    Latest notices
                  </h2> */}
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700">
                  <Eye className="h-4 w-4 text-slate-500" />{' '}
                  {filteredNotices.length} items
                </div>
              </div>

              <div className="relative flex-1 overflow-hidden">
                <button
                  type="button"
                  onClick={prevPage}
                  disabled={noticePage === 0}
                  className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-5 w-5 text-slate-700" />
                </button>
                <button
                  type="button"
                  onClick={nextPage}
                  disabled={noticePage === pageCount - 1}
                  className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-5 w-5 text-slate-700" />
                </button>

                <div className="grid h-full gap-4 md:grid-cols-2">
                  {pageNotices.length ? (
                    pageNotices.map((notice) => {
                      const CategoryIcon =
                        iconForCategory[notice.category] || Bell;
                      return (
                        <article
                          key={notice.id}
                          className={`group rounded-3xl border p-5 shadow-sm transition ${
                            notice.priority === 'Urgent'
                              ? 'border-red-200 shadow-red-50'
                              : 'border-slate-200 hover:shadow-lg'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-sm">
                                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                                  <CategoryIcon className="h-3.5 w-3.5" />{' '}
                                  {notice.category}
                                </span>
                                {notice.pinned && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">
                                    <Pin className="h-3.5 w-3.5" /> Pinned
                                  </span>
                                )}
                              </div>
                              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                                {notice.title}
                              </h3>
                              <p className="mt-3 text-sm leading-6 text-slate-600">
                                {notice.description}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-2 text-sm">
                              <span
                                className={`rounded-2xl px-3 py-1 text-xs font-semibold ${PRIORITY_STYLES[notice.priority]}`}
                              >
                                {notice.priority}
                              </span>
                              <span
                                className={`rounded-2xl px-3 py-1 text-xs font-semibold ${STATUS_STYLES[notice.status]}`}
                              >
                                {notice.status}
                              </span>
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                            <span className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2">
                              <Calendar className="h-4 w-4" /> Posted{' '}
                              {notice.postedDate}
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2">
                              <Clock4 className="h-4 w-4" /> Expires{' '}
                              {notice.expiryDate}
                            </span>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {notice.audience.map((item) => (
                              <span
                                key={item}
                                className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700"
                              >
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-sm text-slate-500">
                            <span className="inline-flex items-center gap-2">
                              <Eye className="h-4 w-4" /> {notice.views} views
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <Send className="h-4 w-4" /> {notice.seen}/
                              {notice.total} seen
                            </span>
                          </div>

                          <div className="mt-4 grid grid-cols-3 gap-2">
                            <button
                              type="button"
                              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                              <Edit3 className="h-3.5 w-3.5" /> Edit
                            </button>
                            <button
                              type="button"
                              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" /> Delete
                            </button>
                            <button
                              type="button"
                              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                              <PauseCircle className="h-3.5 w-3.5" /> Pause
                            </button>
                          </div>
                        </article>
                      );
                    })
                  ) : (
                    <div className="col-span-full rounded-3xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
                      No notices match the current filters.
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
                <span>
                  Showing {pageNotices.length} of {filteredNotices.length}{' '}
                  notices
                </span>
                <span>
                  Page {noticePage + 1} / {pageCount}
                </span>
              </div>
            </section>
          </div>
        </div>
      </div>

      <NavBar />

      {toastMessage && (
        <div className="fixed bottom-24 right-4 z-50 rounded-3xl bg-slate-900 px-5 py-4 text-sm text-white shadow-xl ring-1 ring-white/10">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default AdminNotices;
