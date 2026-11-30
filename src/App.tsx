import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Laptop,
  LayoutDashboard,
  Loader2,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  UserCircle,
  X,
} from 'lucide-react';
import {
  type AssignmentItem,
  INITIAL_ASSIGNMENTS,
  INITIAL_ONLINE_EXAMS,
  INITIAL_PLACEMENTS,
  type OnlineExamItem,
  type PlacementDrive,
  STUDENT_PROFILE,
} from './data/portalData';
import {
  AcademicsView,
  AssignmentsView,
  DashboardView,
  DissertationPlacementView,
  OnlineExamsView,
  ProfileFeeView,
  type TabKey,
  UniversityNoticesPanel,
} from './components/PortalViews';
import { OnlineExamSimulator } from './components/OnlineExamSimulator';

const NAV_ITEMS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    key: 'academics',
    label: 'Academics (Sem 1–4)',
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    key: 'assignments',
    label: 'Assignments',
    icon: <FileText className="h-4 w-4" />,
  },
  {
    key: 'exams',
    label: 'Online Exams & Tests',
    icon: <Laptop className="h-4 w-4" />,
  },
  {
    key: 'dissertation',
    label: 'Thesis & Placements',
    icon: <GraduationCap className="h-4 w-4" />,
  },
  {
    key: 'profile',
    label: 'Profile, ID & Fees',
    icon: <UserCircle className="h-4 w-4" />,
  },
];

const DEMO_CREDENTIALS = {
  enrollmentNo: STUDENT_PROFILE.enrollmentNo, // UU24MTCS0042
  password: 'Deepak@2024',
};

export function App() {
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [loginEnrollment, setLoginEnrollment] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const [isTabLoading, setIsTabLoading] = useState(false);
  const tabTimerRef = useRef<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabChange = (nextTab: TabKey) => {
    if (nextTab === activeTab && !isTabLoading) return;
    if (tabTimerRef.current) {
      window.clearTimeout(tabTimerRef.current);
    }
    setActiveTab(nextTab);
    setIsTabLoading(true);
    tabTimerRef.current = window.setTimeout(() => {
      setIsTabLoading(false);
    }, 380);
  };

  const [assignments, setAssignments] =
    useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [exams, setExams] = useState<OnlineExamItem[]>(INITIAL_ONLINE_EXAMS);
  const [placements, setPlacements] =
    useState<PlacementDrive[]>(INITIAL_PLACEMENTS);
  const [activeExam, setActiveExam] = useState<OnlineExamItem | null>(null);

  const handleSubmitAssignment = (id: string, fileName: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: 'Submitted',
              fileName,
              submittedDate: '30 Nov 2026',
            }
          : a
      )
    );
  };

  const handleCompleteExam = (examId: string, obtainedMarks: number) => {
    setExams((prev) =>
      prev.map((ex) =>
        ex.id === examId
          ? {
              ...ex,
              status: 'Completed',
              obtainedMarks,
              sessionId: `UU-ONL-2026-${Math.floor(10000 + Math.random() * 90000)}`,
            }
          : ex
      )
    );
  };

  const handleApplyDrive = (id: string) => {
    setPlacements((prev) =>
      prev.map((p) => (p.id === id ? { ...p, applied: true } : p))
    );
  };

  /* Sign-Out / Sign-In Screen */
  if (!isSignedIn) {
    const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (isLoggingIn) return;
      if (
        loginEnrollment.trim().toUpperCase() ===
          DEMO_CREDENTIALS.enrollmentNo &&
        loginPassword === DEMO_CREDENTIALS.password
      ) {
        setLoginError('');
        setIsLoggingIn(true);
        window.setTimeout(() => {
          setIsLoggingIn(false);
          setIsSignedIn(true);
        }, 1100);
      } else {
        setLoginError(
          'Invalid Enrollment Number or Password. Please try again.'
        );
      }
    };

    if (isLoggingIn) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#0B2545] via-[#005896] to-[#0077C8] p-4 text-white">
          <div className="flex w-full max-w-sm flex-col items-center rounded-3xl bg-white/10 p-8 text-center backdrop-blur-md ring-1 ring-white/20 shadow-2xl">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
              <img
                src="/uu-logo.webp"
                alt="Uttaranchal University"
                className="h-full w-full object-contain"
              />
            </div>
            <Loader2 className="mt-6 h-8 w-8 animate-spin text-[#84BD00]" />
            <h2 className="mt-4 text-lg font-extrabold tracking-tight">
              Signing in to UU ERP...
            </h2>
            <p className="mt-1 text-xs text-sky-100">
              Verifying credentials & loading your academic portal
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0B2545] via-[#005896] to-[#0077C8] p-4">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-slate-50 p-2 shadow-sm ring-1 ring-slate-200">
              <img
                src="/uu-logo.webp"
                alt="Uttaranchal University Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <h1 className="mt-4 text-xl font-extrabold text-[#0B2545]">
              Uttaranchal University
            </h1>
            <p className="text-xs font-semibold text-[#0077C8]">
              Student ERP & Online Examination Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Enrollment Number
              </label>
              <input
                type="text"
                value={loginEnrollment}
                onChange={(e) => setLoginEnrollment(e.target.value)}
                placeholder="Enter Enrollment ID"
                autoComplete="off"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900 focus:border-[#0077C8] focus:outline-none focus:ring-2 focus:ring-[#0077C8]/20"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Password
              </label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-900 focus:border-[#0077C8] focus:outline-none focus:ring-2 focus:ring-[#0077C8]/20"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0077C8] py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#005896]"
            >
              <LogIn className="h-4 w-4" />
              Sign In to Student Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pendingCount = assignments.filter((a) => a.status === 'Pending').length;
  const liveExamCount = exams.filter((e) => e.status === 'Live Now').length;

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden w-68 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        {/* University Brand Header with Logo */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1 ring-1 ring-slate-200">
            <img
              src="/uu-logo.webp"
              alt="Uttaranchal University"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold text-[#0B2545]">
              Uttaranchal University
            </p>
            <p className="text-[11px] font-semibold text-[#0077C8]">
              Student Portal • ERP
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => handleTabChange(item.key)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#0077C8] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  {item.label}
                </span>
                {item.key === 'assignments' && pendingCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {pendingCount}
                  </span>
                )}
                {item.key === 'exams' && liveExamCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {liveExamCount} Live
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer: Student Info + Sign Out */}
        <div className="border-t border-slate-200 p-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0077C8] to-[#84BD00] text-xs font-extrabold text-white">
                DS
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900">
                  {STUDENT_PROFILE.name}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {STUDENT_PROFILE.shortCourse} • Sem 4 (Final)
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setLoginEnrollment('');
                setLoginPassword('');
                setLoginError('');
                setIsSignedIn(false);
              }}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-1.5 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Log Out
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-50 flex w-72 flex-col bg-white p-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/uu-logo.webp"
                  alt="Uttaranchal University"
                  className="h-10 w-10 object-contain"
                />
                <span className="text-sm font-extrabold text-[#0B2545]">
                  Uttaranchal University
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-4 flex-1 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => {
                      handleTabChange(item.key);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                      active
                        ? 'bg-[#0077C8] text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      {item.label}
                    </span>
                    {item.key === 'assignments' && pendingCount > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {pendingCount}
                      </span>
                    )}
                    {item.key === 'exams' && liveExamCount > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {liveExamCount} Live
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-slate-200 pt-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs font-bold text-slate-900">
                  {STUDENT_PROFILE.name}
                </p>
                <p className="text-[11px] text-slate-500">
                  {STUDENT_PROFILE.enrollmentNo} • Sem 4
                </p>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setLoginEnrollment('');
                    setLoginPassword('');
                    setLoginError('');
                    setIsSignedIn(false);
                  }}
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-1.5 text-xs font-semibold text-rose-700"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Log Out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="no-print sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <img
                src="/uu-logo.webp"
                alt="UU Logo"
                className="h-8 w-8 object-contain"
              />
              <span className="text-sm font-extrabold text-[#0B2545]">
                UU Portal
              </span>
            </div>
            <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              Online Exam & E-Assessment Mode Active
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-bold text-slate-900">
                {STUDENT_PROFILE.name}
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                {STUDENT_PROFILE.enrollmentNo} • Sem 4 (M.Tech CSE)
              </p>
            </div>
            <button
              onClick={() => handleTabChange('profile')}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0077C8] text-xs font-extrabold text-white shadow-sm"
              title="View Student Profile"
            >
              DS
            </button>
            <button
              onClick={() => {
                setLoginEnrollment('');
                setLoginPassword('');
                setLoginError('');
                setIsSignedIn(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              title="Log Out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
        </header>

        {/* Page Content + Persistent University Notices (Side on Desktop, End on Phone) */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 p-3.5 pb-24 sm:p-6 lg:p-8 lg:pb-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
            <div className="min-w-0 flex-1">
              {isTabLoading ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <Loader2 className="h-5 w-5 animate-spin text-[#0077C8]" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Loading{' '}
                        {NAV_ITEMS.find((n) => n.key === activeTab)?.label ??
                          'Section'}
                        ...
                      </p>
                      <p className="text-xs text-slate-500">
                        Fetching latest UU ERP records
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="h-32 animate-pulse rounded-2xl bg-slate-200/70" />
                    <div className="h-32 animate-pulse rounded-2xl bg-slate-200/70" />
                  </div>
                  <div className="h-52 animate-pulse rounded-2xl bg-slate-200/70" />
                </div>
              ) : (
                <>
                  {activeTab === 'dashboard' && (
                    <DashboardView
                      assignments={assignments}
                      exams={exams}
                      onNavigate={handleTabChange}
                      onLaunchExam={setActiveExam}
                    />
                  )}
                  {activeTab === 'academics' && <AcademicsView />}
                  {activeTab === 'assignments' && (
                    <AssignmentsView
                      assignments={assignments}
                      onSubmitAssignment={handleSubmitAssignment}
                    />
                  )}
                  {activeTab === 'exams' && (
                    <OnlineExamsView exams={exams} onLaunchExam={setActiveExam} />
                  )}
                  {activeTab === 'dissertation' && (
                    <DissertationPlacementView
                      placements={placements}
                      onApplyDrive={handleApplyDrive}
                    />
                  )}
                  {activeTab === 'profile' && <ProfileFeeView />}
                </>
              )}
            </div>

            {activeTab === 'dashboard' && !isTabLoading && (
              <UniversityNoticesPanel />
            )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="no-print fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 px-1 py-1.5 backdrop-blur-md lg:hidden">
        {[
          { key: 'dashboard' as TabKey, label: 'Home', icon: <LayoutDashboard className="h-4 w-4" /> },
          { key: 'academics' as TabKey, label: 'Academics', icon: <BookOpen className="h-4 w-4" /> },
          { key: 'assignments' as TabKey, label: 'Tasks', icon: <FileText className="h-4 w-4" />, badge: pendingCount },
          { key: 'exams' as TabKey, label: 'Exams', icon: <Laptop className="h-4 w-4" />, badge: liveExamCount },
          { key: 'profile' as TabKey, label: 'Profile', icon: <UserCircle className="h-4 w-4" /> },
        ].map((item) => {
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              onClick={() => handleTabChange(item.key)}
              className={`relative flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[10px] font-semibold transition ${
                active ? 'text-[#0077C8]' : 'text-slate-500'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute right-1.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[9px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Live Online Exam Simulator Modal */}
      {activeExam && (
        <OnlineExamSimulator
          exam={activeExam}
          onClose={() => setActiveExam(null)}
          onComplete={handleCompleteExam}
        />
      )}
    </div>
  );
}

export default App;
