import React, { useState } from 'react';
import {
  Award,
  Bell,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  MonitorPlay,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCheck,
  Video,
  X,
} from 'lucide-react';
import {
  type AssignmentItem,
  DISSERTATION_MILESTONES,
  EXAM_SCHEDULE_META,
  FEE_RECORDS,
  NOTICES,
  type OnlineExamItem,
  type PlacementDrive,
  SEMESTERS,
  STUDENT_PROFILE,
} from '../data/portalData';

export type TabKey =
  | 'dashboard'
  | 'academics'
  | 'assignments'
  | 'exams'
  | 'dissertation'
  | 'profile';

export const UniversityNoticesPanel: React.FC = () => (
  <aside className="no-print w-full shrink-0 xl:w-80">
    <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[#0077C8]" />
          <h2 className="text-base font-bold text-slate-900">
            University Notices
          </h2>
        </div>
        <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-[#0077C8]">
          {NOTICES.length} Updates
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {NOTICES.map((n) => (
          <div
            key={n.id}
            className="rounded-xl border border-slate-100 bg-slate-50 p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[10px] font-bold uppercase text-[#0077C8]">
                {n.tag}
              </span>
              <span className="text-[11px] text-slate-400">{n.date}</span>
            </div>
            <h3 className="mt-1.5 text-xs font-bold text-slate-900">
              {n.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {n.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  </aside>
);

/* -------------------------------------------------------------------------- */
/* 1. DASHBOARD OVERVIEW                                                      */
/* -------------------------------------------------------------------------- */
export const DashboardView: React.FC<{
  assignments: AssignmentItem[];
  exams: OnlineExamItem[];
  onNavigate: (tab: TabKey) => void;
  onLaunchExam: (exam: OnlineExamItem) => void;
}> = ({ assignments, exams, onNavigate, onLaunchExam }) => {
  const pendingAssignments = assignments.filter((a) => a.status === 'Pending');
  const liveExams = exams.filter((e) => e.status === 'Live Now');
  const upcomingExams = exams.filter((e) => e.status === 'Scheduled');

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0B2545] via-[#005896] to-[#0077C8] p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-sky-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#84BD00]" />
              Final Semester • Academic Session {STUDENT_PROFILE.batch}
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Welcome back, {STUDENT_PROFILE.name}!
            </h1>
            <p className="mt-1.5 text-sm text-sky-100 sm:text-base">
              {STUDENT_PROFILE.course} • Semester {STUDENT_PROFILE.currentSemester} (Last Semester) • Enrollment:{' '}
              <span className="font-mono font-semibold text-white">
                {STUDENT_PROFILE.enrollmentNo}
              </span>
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-sky-100">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
                <Laptop className="h-3.5 w-3.5 text-[#84BD00]" />
                {STUDENT_PROFILE.examModeNote}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
                <UserCheck className="h-3.5 w-3.5 text-[#84BD00]" />
                Mentor: {STUDENT_PROFILE.mentor}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              onClick={() => onNavigate('exams')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#84BD00] px-4 py-2.5 text-sm font-bold text-slate-950 shadow-md transition hover:bg-[#73a500]"
            >
              <MonitorPlay className="h-4 w-4" />
              Online Exam Center ({liveExams.length} Live)
            </button>
            <button
              onClick={() => onNavigate('assignments')}
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <FileText className="h-4 w-4" />
              Assignments ({pendingAssignments.length} Due)
            </button>
          </div>
        </div>
        {/* Subtle decorative circles */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#84BD00]/15" />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Cumulative CGPA
            </span>
            <span className="rounded-lg bg-sky-50 p-2 text-[#0077C8]">
              <Award className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {STUDENT_PROFILE.cgpa}
            <span className="text-sm font-semibold text-slate-400"> / 10</span>
          </p>
          <p className="mt-1 text-xs font-medium text-emerald-600">
            57 / 57 Credits Earned (Sem 1–3)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Overall Attendance
            </span>
            <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {STUDENT_PROFILE.overallAttendance}%
          </p>
          <p className="mt-1 text-xs font-medium text-slate-500">
            Eligible for all Online End-Term Exams
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pending Assignments
            </span>
            <span className="rounded-lg bg-amber-50 p-2 text-amber-600">
              <FileText className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {pendingAssignments.length}
          </p>
          <p className="mt-1 text-xs font-medium text-amber-700">
            Next due: {pendingAssignments[0]?.dueDate ?? 'All caught up!'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Online Exams & Tests
            </span>
            <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <Laptop className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {liveExams.length} Live
            <span className="ml-2 text-sm font-semibold text-slate-400">
              • {upcomingExams.length} Scheduled
            </span>
          </p>
          <p className="mt-1 text-xs font-medium text-indigo-600">
            100% Online Proctored Mode
          </p>
        </div>
      </div>

      {/* Main Grid: SGPA Chart + Live Online Tests & Notices */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 cols: Live Online Tests + SGPA Progression */}
        <div className="space-y-6 lg:col-span-2">
          {/* Live Online Tests Quick Launch */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Live Online Tests & Upcoming Exams
                </h2>
                <p className="text-xs text-slate-500">
                  All tests & end-semester exams are conducted online via UU Proctored Portal
                </p>
              </div>
              <button
                onClick={() => onNavigate('exams')}
                className="text-xs font-semibold text-[#0077C8] hover:underline"
              >
                View All →
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {exams
                .filter((e) => e.status !== 'Completed')
                .slice(0, 3)
                .map((exam) => (
                  <div
                    key={exam.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-white px-2 py-0.5 font-mono text-xs font-bold text-[#0077C8] ring-1 ring-slate-200">
                          {exam.subjectCode}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            exam.status === 'Live Now'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {exam.status}
                        </span>
                        <span className="text-xs text-slate-500">
                          {exam.durationMinutes} mins • {exam.totalMarks} Marks
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-slate-900">
                        {exam.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {exam.date} • {exam.timeWindow} • {exam.proctoringMode}
                      </p>
                    </div>

                    {exam.status === 'Live Now' && exam.questions ? (
                      <button
                        onClick={() => onLaunchExam(exam)}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0077C8] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#005896]"
                      >
                        <MonitorPlay className="h-4 w-4" />
                        Start Online Test
                      </button>
                    ) : (
                      <button
                        onClick={() => onNavigate('exams')}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        View Schedule
                      </button>
                    )}
                  </div>
                ))}
            </div>
          </div>

          {/* Semester 1–4 SGPA Progression */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  M.Tech CSE Academic Progression (Sem 1 – 4)
                </h2>
                <p className="text-xs text-slate-500">
                  Consistent upward SGPA trend across all completed online semesters
                </p>
              </div>
              <button
                onClick={() => onNavigate('academics')}
                className="text-xs font-semibold text-[#0077C8] hover:underline"
              >
                Full Transcript →
              </button>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-3 sm:gap-5">
              {SEMESTERS.map((sem) => {
                const heightPct = sem.sgpa ? Math.round((sem.sgpa / 10) * 100) : 78;
                return (
                  <div key={sem.semester} className="flex flex-col items-center">
                    <div className="flex h-36 w-full max-w-[68px] items-end justify-center rounded-xl bg-slate-100 p-1.5">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`flex w-full items-start justify-center rounded-lg pt-2 text-xs font-extrabold text-white transition-all ${
                          sem.status === 'Completed'
                            ? 'bg-gradient-to-t from-[#0077C8] to-sky-400'
                            : 'border-2 border-dashed border-[#84BD00] bg-[#84BD00]/20 text-slate-700'
                        }`}
                      >
                        {sem.sgpa ? sem.sgpa.toFixed(2) : 'Active'}
                      </div>
                    </div>
                    <p className="mt-2 text-xs font-bold text-slate-800">
                      Sem {sem.semester}
                    </p>
                    <p className="text-[11px] text-slate-500">{sem.status}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right col: Notices & Dissertation Card */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#0077C8]" />
              <h2 className="text-base font-bold text-slate-900">
                University Notices
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              {NOTICES.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[10px] font-bold uppercase text-[#0077C8]">
                      {n.tag}
                    </span>
                    <span className="text-[11px] text-slate-400">{n.date}</span>
                  </div>
                  <h3 className="mt-1.5 text-xs font-bold text-slate-900">
                    {n.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {n.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-emerald-50/50 p-5 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0077C8]">
              Final Sem M.Tech Dissertation
            </span>
            <h3 className="mt-1.5 text-sm font-bold leading-snug text-slate-900">
              {STUDENT_PROFILE.dissertationTitle}
            </h3>
            <p className="mt-2 text-xs text-slate-600">
              Guide: <span className="font-semibold">{STUDENT_PROFILE.mentor}</span>
            </p>
            <button
              onClick={() => onNavigate('dissertation')}
              className="mt-4 w-full rounded-xl bg-[#0B2545] py-2 text-xs font-semibold text-white transition hover:bg-[#005896]"
            >
              Track Thesis & Placements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. ACADEMICS & RESULTS (SEM 1 – 4)                                         */
/* -------------------------------------------------------------------------- */
export const AcademicsView: React.FC = () => {
  const [selectedSem, setSelectedSem] = useState<number>(4);
  const sem = SEMESTERS.find((s) => s.semester === selectedSem) ?? SEMESTERS[3];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            Academics & Semester Results
          </h1>
          <p className="text-sm text-slate-500">
            Complete M.Tech CSE record across Semesters 1–4 (all assessments conducted online)
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <Printer className="h-4 w-4" />
          Print Grade Summary
        </button>
      </div>

      {/* Semester Switcher */}
      <div className="flex flex-wrap gap-2">
        {SEMESTERS.map((s) => (
          <button
            key={s.semester}
            onClick={() => setSelectedSem(s.semester)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              selectedSem === s.semester
                ? 'bg-[#0077C8] text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {s.label}
            {s.sgpa && (
              <span
                className={`ml-2 rounded-md px-1.5 py-0.5 text-xs ${
                  selectedSem === s.semester
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                SGPA {s.sgpa.toFixed(2)}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Semester Summary Card */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-4">
        <div>
          <p className="text-xs font-medium text-slate-500">Academic Session</p>
          <p className="mt-1 text-sm font-bold text-slate-900">{sem.session}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Semester Status</p>
          <span
            className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
              sem.status === 'Completed'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {sem.status}
          </span>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Credits</p>
          <p className="mt-1 text-sm font-bold text-slate-900">
            {sem.status === 'Completed'
              ? `${sem.earnedCredits} / ${sem.totalCredits} Earned`
              : `${sem.totalCredits} Registered`}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Semester SGPA</p>
          <p className="mt-1 text-lg font-extrabold text-[#0077C8]">
            {sem.sgpa ? sem.sgpa.toFixed(2) : 'Awaiting Final Online Exams'}
          </p>
        </div>
      </div>

      {/* Subjects Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {sem.subjects.map((sub) => (
          <div
            key={sub.code}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-sky-50 px-2 py-0.5 font-mono text-xs font-bold text-[#0077C8]">
                    {sub.code}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {sub.credits} Cr • {sub.examMode}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-slate-900">
                  {sub.name}
                </p>
                <p className="text-xs text-slate-500">{sub.faculty}</p>
              </div>
              <span
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                  sub.grade === 'O'
                    ? 'bg-emerald-100 text-emerald-800'
                    : sub.grade.startsWith('A')
                    ? 'bg-sky-100 text-sky-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {sub.grade}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs">
              <div>
                <p className="text-[10px] text-slate-500">Internal</p>
                <p className="font-bold text-slate-800">
                  {sub.internalMarks}/{sub.internalMax}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500">Online Exam</p>
                <p className="font-bold text-slate-800">
                  {sub.externalMarks !== null
                    ? `${sub.externalMarks}/${sub.externalMax}`
                    : 'Pending'}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500">Attendance</p>
                <p className="font-bold text-emerald-700">{sub.attendance}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Subjects Table (Desktop) */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Course</th>
                <th className="px-4 py-3.5">Faculty</th>
                <th className="px-4 py-3.5">Cr</th>
                <th className="px-4 py-3.5">Internal</th>
                <th className="px-4 py-3.5">Online Exam / Viva</th>
                <th className="px-4 py-3.5">Attendance</th>
                <th className="px-4 py-3.5">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sem.subjects.map((sub) => (
                <tr key={sub.code} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-sky-50 px-2 py-0.5 font-mono text-xs font-bold text-[#0077C8]">
                        {sub.code}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {sub.examMode}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-slate-900">{sub.name}</p>
                  </td>
                  <td className="px-4 py-4 text-xs font-medium text-slate-600">
                    {sub.faculty}
                  </td>
                  <td className="px-4 py-4 font-semibold text-slate-700">
                    {sub.credits}
                  </td>
                  <td className="px-4 py-4 text-xs font-semibold text-slate-700">
                    {sub.internalMarks} / {sub.internalMax}
                  </td>
                  <td className="px-4 py-4 text-xs font-semibold text-slate-700">
                    {sub.externalMarks !== null
                      ? `${sub.externalMarks} / ${sub.externalMax}`
                      : 'Pending (Online)'}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${sub.attendance}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {sub.attendance}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${
                        sub.grade === 'O'
                          ? 'bg-emerald-100 text-emerald-800'
                          : sub.grade.startsWith('A')
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {sub.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. ASSIGNMENTS & SUBMISSIONS                                               */
/* -------------------------------------------------------------------------- */
export const AssignmentsView: React.FC<{
  assignments: AssignmentItem[];
  onSubmitAssignment: (id: string, fileName: string) => void;
}> = ({ assignments, onSubmitAssignment }) => {
  const [semFilter, setSemFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeUpload, setActiveUpload] = useState<AssignmentItem | null>(null);
  const [fileInputName, setFileInputName] = useState('');

  const filtered = assignments.filter((a) => {
    const matchSem = semFilter === 'all' || a.semester === Number(semFilter);
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSem && matchStatus;
  });

  const handleConfirmUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeUpload) return;
    const finalName =
      fileInputName.trim() || `${activeUpload.subjectCode}_Deepak_Singh.pdf`;
    onSubmitAssignment(activeUpload.id, finalName);
    setActiveUpload(null);
    setFileInputName('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
          Assignments & Lab Submissions
        </h1>
        <p className="text-sm text-slate-500">
          Review graded work from Semesters 1–3 and submit Semester 4 deliverables online
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={semFilter}
          onChange={(e) => setSemFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700"
        >
          <option value="all">All Semesters (1–4)</option>
          <option value="4">Semester 4 (Current)</option>
          <option value="3">Semester 3</option>
          <option value="2">Semester 2</option>
          <option value="1">Semester 1</option>
        </select>

        <div className="flex flex-wrap gap-1.5">
          {['all', 'Pending', 'Submitted', 'Graded'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                statusFilter === st
                  ? 'bg-[#0077C8] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {st === 'all' ? 'All Statuses' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Assignment Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((a) => (
          <div
            key={a.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-sky-50 px-2.5 py-1 font-mono text-xs font-bold text-[#0077C8]">
                  Sem {a.semester} • {a.subjectCode}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    a.status === 'Graded'
                      ? 'bg-emerald-100 text-emerald-800'
                      : a.status === 'Submitted'
                      ? 'bg-sky-100 text-sky-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {a.status}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">{a.title}</h3>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {a.subjectName}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {a.description}
              </p>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Due: {a.dueDate}</span>
                <span className="font-semibold text-slate-700">
                  {a.marks !== undefined
                    ? `Score: ${a.marks} / ${a.maxMarks}`
                    : `Max Marks: ${a.maxMarks}`}
                </span>
              </div>

              {a.fileName && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Submitted: {a.fileName} ({a.submittedDate})
                </p>
              )}

              {a.feedback && (
                <p className="mt-1.5 rounded-lg bg-slate-50 p-2 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Faculty Feedback:</span>{' '}
                  {a.feedback}
                </p>
              )}

              {a.status === 'Pending' && (
                <button
                  onClick={() => {
                    setActiveUpload(a);
                    setFileInputName(`${a.subjectCode}_Deepak_Singh.pdf`);
                  }}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0077C8] py-2 text-xs font-bold text-white transition hover:bg-[#005896]"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload & Submit Online
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {activeUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleConfirmUpload}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Submit Assignment Online
              </h3>
              <button
                type="button"
                onClick={() => setActiveUpload(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {activeUpload.subjectCode} — {activeUpload.title}
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Select File (PDF / ZIP / IPYNB)
                </label>
                <input
                  type="file"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setFileInputName(f.name);
                  }}
                  className="mt-1.5 block w-full rounded-xl border border-slate-300 p-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-sky-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#0077C8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Submission Filename
                </label>
                <input
                  type="text"
                  value={fileInputName}
                  onChange={(e) => setFileInputName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-medium text-slate-800"
                  required
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveUpload(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Confirm Submission
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. ONLINE EXAMINATION & TEST CENTER                                        */
/* -------------------------------------------------------------------------- */
export const OnlineExamsView: React.FC<{
  exams: OnlineExamItem[];
  onLaunchExam: (exam: OnlineExamItem) => void;
}> = ({ exams, onLaunchExam }) => {
  const [showAdmitCard, setShowAdmitCard] = useState(false);

  const liveOrScheduled = exams.filter((e) => e.status !== 'Completed');
  const completed = exams.filter((e) => e.status === 'Completed');

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% Online Proctored Examination Portal
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Online Exams, Unit Tests & Viva Center
          </h1>
          <p className="text-sm text-slate-500">
            All quizzes, mid-terms, end-semester theory exams, and thesis vivas are conducted online.
          </p>
        </div>

        <button
          onClick={() => setShowAdmitCard((v) => !v)}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-[#0B2545] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-[#005896]"
        >
          <Download className="h-4 w-4" />
          {showAdmitCard ? 'Hide Online Admit Card' : 'View Sem 4 Online Admit Card'}
        </button>
      </div>

      {/* Online Admit Card Preview */}
      {showAdmitCard && (
        <div className="rounded-2xl border-2 border-[#0077C8] bg-white p-6 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <img
                src="/uu-logo.webp"
                alt="Uttaranchal University"
                className="h-14 w-14 object-contain"
              />
              <div>
                <h3 className="text-base font-extrabold uppercase text-[#0B2545]">
                  Uttaranchal University, Dehradun
                </h3>
                <p className="text-xs font-semibold text-[#0077C8]">
                  E-Admit Card — End-Semester Online Proctored Examination (Sem 4)
                </p>
              </div>
            </div>
            <button
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" /> Print Admit Card
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
            <div>
              <span className="text-slate-500">Student Name</span>
              <p className="font-bold text-slate-900">{STUDENT_PROFILE.name}</p>
            </div>
            <div>
              <span className="text-slate-500">Enrollment No.</span>
              <p className="font-mono font-bold text-slate-900">
                {STUDENT_PROFILE.enrollmentNo}
              </p>
            </div>
            <div>
              <span className="text-slate-500">Ref. No. & Issued</span>
              <p className="font-mono font-bold text-slate-900">
                {EXAM_SCHEDULE_META.refNo} ({EXAM_SCHEDULE_META.issuedOn})
              </p>
            </div>
            <div>
              <span className="text-slate-500">Examination Mode</span>
              <p className="font-bold text-emerald-700">100% Online Proctored</p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600">
                <tr>
                  <th className="px-3 py-2">Date & Day</th>
                  <th className="px-3 py-2">Code</th>
                  <th className="px-3 py-2">Course Title</th>
                  <th className="px-3 py-2">Online Window</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {exams
                  .filter((e) => e.semester === 4 && e.status === 'Scheduled')
                  .map((e) => (
                    <tr key={e.id}>
                      <td className="px-3 py-2 font-semibold text-slate-800">
                        {e.date} {e.day ? `(${e.day})` : ''}
                      </td>
                      <td className="px-3 py-2 font-mono font-bold text-[#0077C8]">
                        {e.subjectCode}
                      </td>
                      <td className="px-3 py-2 text-slate-700">{e.subjectName}</td>
                      <td className="px-3 py-2 text-slate-600">{e.timeWindow}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Note: No exams scheduled on Sundays and gazetted holidays (25 Dec 2026, 01 Jan 2027). Join the online proctored portal 30 minutes before {EXAM_SCHEDULE_META.examTime}.
          </p>
        </div>
      )}

      {/* Live & Upcoming Online Exams */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          Active & Scheduled Online Assessments (Semester 4)
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {liveOrScheduled.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-sky-50 px-2.5 py-1 font-mono text-xs font-bold text-[#0077C8]">
                    {exam.subjectCode} • {exam.type}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      exam.status === 'Live Now'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {exam.status}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {exam.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {exam.subjectName}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#0077C8]" />
                    {exam.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#0077C8]" />
                    {exam.durationMinutes} mins ({exam.totalMarks} Marks)
                  </div>
                  <div className="col-span-2 flex items-center gap-1.5">
                    <Laptop className="h-3.5 w-3.5 text-emerald-600" />
                    {exam.proctoringMode}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                {exam.status === 'Live Now' && exam.questions ? (
                  <button
                    onClick={() => onLaunchExam(exam)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0077C8] py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#005896]"
                  >
                    <MonitorPlay className="h-4 w-4" />
                    Launch Online Proctored Test
                  </button>
                ) : exam.vivaLink ? (
                  <a
                    href={exam.vivaLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0077C8] bg-sky-50 py-2.5 text-xs font-bold text-[#0077C8] hover:bg-sky-100"
                  >
                    <Video className="h-4 w-4" />
                    Online Viva Room Link (Opens on {exam.date})
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-center text-xs font-semibold text-slate-500">
                    Exam Link Unlocks 15 Mins Before {exam.timeWindow}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Completed Online Exam History */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          Completed Online Exam History (Sem 1 – Sem 4)
        </h2>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {completed.map((ex) => (
            <div
              key={ex.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="rounded bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0077C8]">
                    Sem {ex.semester} • {ex.subjectCode}
                  </span>
                  <p className="mt-1.5 text-sm font-bold text-slate-900">
                    {ex.title}
                  </p>
                  <p className="text-xs text-slate-500">{ex.subjectName}</p>
                </div>
                <span className="shrink-0 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800">
                  {ex.obtainedMarks}/{ex.totalMarks}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                <span>{ex.date}</span>
                <span className="font-mono">{ex.sessionId ?? 'UU-ONL-VERIFIED'}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Sem</th>
                  <th className="px-4 py-3">Exam & Subject</th>
                  <th className="px-4 py-3">Date & Mode</th>
                  <th className="px-4 py-3">Proctor Session ID</th>
                  <th className="px-4 py-3">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {completed.map((ex) => (
                  <tr key={ex.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-semibold text-slate-700">
                      Sem {ex.semester}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-slate-900">{ex.title}</p>
                      <p className="text-xs text-slate-500">
                        {ex.subjectCode} • {ex.subjectName}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      <p>{ex.date}</p>
                      <p className="text-emerald-700">{ex.proctoringMode}</p>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-500">
                      {ex.sessionId ?? 'UU-ONL-VERIFIED'}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800">
                        {ex.obtainedMarks} / {ex.totalMarks}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. DISSERTATION & PLACEMENT CELL                                           */
/* -------------------------------------------------------------------------- */
export const DissertationPlacementView: React.FC<{
  placements: PlacementDrive[];
  onApplyDrive: (id: string) => void;
}> = ({ placements, onApplyDrive }) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
          M.Tech Dissertation & Placement Cell
        </h1>
        <p className="text-sm text-slate-500">
          Track your final-semester thesis defense milestones and campus placement drives
        </p>
      </div>

      {/* Dissertation Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold text-[#0077C8]">
              <GraduationCap className="h-3.5 w-3.5" />
              MTCS-401 • Dissertation Phase-II (12 Credits)
            </span>
            <h2 className="mt-2 text-lg font-extrabold text-slate-900">
              {STUDENT_PROFILE.dissertationTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Supervisor: <span className="font-semibold">{STUDENT_PROFILE.mentor}</span> ({STUDENT_PROFILE.mentorDesignation})
            </p>
          </div>
          <span className="rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
            Online Defense: 06 Jan 2027
          </span>
        </div>

        <div className="mt-5 space-y-3">
          {DISSERTATION_MILESTONES.map((m) => (
            <div
              key={m.id}
              className="flex flex-col justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#0077C8]">{m.phase}</span>
                  <span className="text-xs text-slate-400">• {m.date}</span>
                </div>
                <h4 className="mt-0.5 text-sm font-bold text-slate-900">{m.title}</h4>
                <p className="text-xs text-slate-600">{m.remarks}</p>
              </div>
              <span
                className={`shrink-0 self-start rounded-full px-3 py-1 text-xs font-bold sm:self-center ${
                  m.status === 'Completed'
                    ? 'bg-emerald-100 text-emerald-800'
                    : m.status === 'In Progress'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {m.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Placement Drives */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-[#0077C8]" />
          <h2 className="text-base font-bold text-slate-900">
            Corporate Resource Center (CRC) — Placement Drives
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {placements.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
                    {p.ctc}
                  </span>
                  <span className="text-xs text-slate-400">Due {p.deadline}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {p.company}
                </h3>
                <p className="text-xs font-semibold text-[#0077C8]">{p.role}</p>
                <p className="mt-2 text-xs text-slate-600">{p.mode}</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Eligibility: {p.eligibility}
                </p>
              </div>
              <button
                disabled={p.applied}
                onClick={() => onApplyDrive(p.id)}
                className={`mt-4 w-full rounded-xl py-2 text-xs font-bold transition ${
                  p.applied
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-[#0077C8] text-white hover:bg-[#005896]'
                }`}
              >
                {p.applied ? '✓ Applied' : 'Apply Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. PROFILE, DIGITAL ID CARD & FEE LEDGER                                   */
/* -------------------------------------------------------------------------- */
export const ProfileFeeView: React.FC = () => {
  const [feeRecords, setFeeRecords] = useState(FEE_RECORDS);
  const totalDue = feeRecords.reduce((sum, f) => sum + f.dueAmount, 0);
  const totalPaid = feeRecords.reduce((sum, f) => sum + f.paidAmount, 0);
  const grandTotal = feeRecords.reduce((sum, f) => sum + f.total, 0);

  const handlePayRemaining = (semester: number) => {
    setFeeRecords((prev) =>
      prev.map((f) =>
        f.semester === semester
          ? {
              ...f,
              paidAmount: f.total,
              dueAmount: 0,
              paidOn: '30 Nov 2026',
              receiptNo: 'UU/RCPT/2026/44890',
              status: 'Paid',
            }
          : f
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
          Student Profile, Digital ID & Fee Ledger
        </h1>
        <p className="text-sm text-slate-500">
          Official Uttaranchal University records for {STUDENT_PROFILE.name}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Digital Student ID Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
          <div className="flex items-center gap-3 bg-[#0B2545] px-5 py-4 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white p-1">
              <img
                src="/uu-logo.webp"
                alt="Uttaranchal University"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider">
                Uttaranchal University
              </p>
              <p className="text-[11px] text-sky-200">
                Dehradun • Official Digital Student ID
              </p>
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0077C8] to-[#84BD00] text-xl font-extrabold text-white shadow">
                DS
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {STUDENT_PROFILE.name}
                </h3>
                <p className="text-xs font-semibold text-[#0077C8]">
                  {STUDENT_PROFILE.course}
                </p>
                <p className="text-xs text-slate-500">
                  Semester 4 (Final) • {STUDENT_PROFILE.batch}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Enrollment No.</span>
                <span className="font-mono font-bold text-slate-900">
                  {STUDENT_PROFILE.enrollmentNo}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">University Roll No.</span>
                <span className="font-mono font-bold text-slate-900">
                  {STUDENT_PROFILE.rollNo}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">School</span>
                <span className="font-semibold text-slate-800">UIT, Dehradun</span>
              </div>
              <div className="flex items-center gap-2 pt-1 text-slate-600">
                <Mail className="h-3.5 w-3.5 text-[#0077C8]" />
                <span className="truncate">{STUDENT_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="h-3.5 w-3.5 text-[#0077C8]" />
                <span>{STUDENT_PROFILE.phone}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-600">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0077C8]" />
                <span>{STUDENT_PROFILE.campusAddress}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Fee Ledger */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#0077C8]" />
              <h2 className="text-base font-bold text-slate-900">
                Fee Payment Ledger (Semesters 1 – 4)
              </h2>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                totalDue > 0
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {totalDue > 0
                ? `₹${totalDue.toLocaleString('en-IN')} Remaining (Sem 4)`
                : 'All Dues Cleared'}
            </span>
          </div>

          {/* Mobile Fee Cards */}
          <div className="mt-4 space-y-3 md:hidden">
            {feeRecords.map((f) => (
              <div
                key={f.semester}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold text-slate-900">{f.label}</p>
                  {f.dueAmount > 0 ? (
                    <button
                      onClick={() => handlePayRemaining(f.semester)}
                      className="shrink-0 rounded-lg bg-[#0077C8] px-2.5 py-1 text-[11px] font-bold text-white"
                    >
                      Pay ₹{f.dueAmount.toLocaleString('en-IN')}
                    </button>
                  ) : (
                    <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
                      {f.status}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] text-slate-500">
                  {f.registrationFee > 0 && `Reg ₹${f.registrationFee.toLocaleString('en-IN')} + `}
                  Tuition ₹{f.tuitionFee.toLocaleString('en-IN')} + Exam ₹{f.examFee.toLocaleString('en-IN')}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-white p-2.5">
                  <div>
                    <p className="text-[10px] text-slate-500">Total</p>
                    <p className="font-bold text-slate-900">
                      ₹{f.total.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Paid</p>
                    <p className="font-bold text-emerald-700">
                      ₹{f.paidAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Remaining</p>
                    <p
                      className={`font-bold ${
                        f.dueAmount > 0 ? 'text-rose-600' : 'text-slate-400'
                      }`}
                    >
                      ₹{f.dueAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
                <p className="mt-2 font-mono text-[11px] text-slate-500">
                  {f.paidOn} • {f.receiptNo}
                </p>
              </div>
            ))}
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Program Total (Sem 1–4)</span>
                <span>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="mt-1 flex justify-between font-semibold text-emerald-700">
                <span>Total Paid</span>
                <span>₹{totalPaid.toLocaleString('en-IN')}</span>
              </div>
              <div className="mt-1 flex justify-between font-bold text-rose-600">
                <span>Remaining Balance</span>
                <span>₹{totalDue.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Desktop Fee Table */}
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[740px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Semester</th>
                  <th className="px-3 py-3">Reg. + Tuition + Exam</th>
                  <th className="px-3 py-3">Total</th>
                  <th className="px-3 py-3">Paid</th>
                  <th className="px-3 py-3">Remaining</th>
                  <th className="px-3 py-3">Receipt</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {feeRecords.map((f) => (
                  <tr key={f.semester}>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      {f.label}
                    </td>
                    <td className="px-3 py-3.5 text-slate-600">
                      {f.registrationFee > 0 && (
                        <span className="mr-1 font-semibold text-[#0077C8]">
                          Reg ₹{f.registrationFee.toLocaleString('en-IN')} +
                        </span>
                      )}
                      ₹{f.tuitionFee.toLocaleString('en-IN')} + ₹
                      {f.examFee.toLocaleString('en-IN')}
                    </td>
                    <td className="px-3 py-3.5 font-bold text-slate-900">
                      ₹{f.total.toLocaleString('en-IN')}
                    </td>
                    <td className="px-3 py-3.5 font-semibold text-emerald-700">
                      ₹{f.paidAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-3 py-3.5 font-bold">
                      {f.dueAmount > 0 ? (
                        <span className="text-rose-600">
                          ₹{f.dueAmount.toLocaleString('en-IN')}
                        </span>
                      ) : (
                        <span className="text-slate-400">₹0</span>
                      )}
                    </td>
                    <td className="px-3 py-3.5 text-slate-500">
                      <p className="text-slate-700">{f.paidOn}</p>
                      <p className="font-mono text-[11px]">{f.receiptNo}</p>
                    </td>
                    <td className="px-3 py-3.5">
                      {f.dueAmount > 0 ? (
                        <button
                          onClick={() => handlePayRemaining(f.semester)}
                          className="rounded-lg bg-[#0077C8] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#005896]"
                        >
                          Pay ₹{f.dueAmount.toLocaleString('en-IN')}
                        </button>
                      ) : (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
                          {f.status}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t-2 border-slate-200 bg-slate-50">
                <tr>
                  <td colSpan={2} className="px-4 py-3 text-right font-bold text-slate-700">
                    Program Totals (Sem 1–4):
                  </td>
                  <td className="px-3 py-3 text-sm font-extrabold text-slate-900">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </td>
                  <td className="px-3 py-3 text-sm font-extrabold text-emerald-700">
                    ₹{totalPaid.toLocaleString('en-IN')}
                  </td>
                  <td className="px-3 py-3 text-sm font-extrabold text-rose-600">
                    ₹{totalDue.toLocaleString('en-IN')}
                  </td>
                  <td colSpan={2} className="px-3 py-3 text-xs font-semibold text-slate-600">
                    {totalDue > 0 ? 'Sem 4 Balance Pending' : 'All Semesters Cleared'}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
