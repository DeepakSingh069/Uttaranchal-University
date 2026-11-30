import React, { useEffect, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Clock,
  Flag,
  Lock,
  Mic,
  ShieldCheck,
  X,
  AlertTriangle,
  Award,
} from 'lucide-react';
import { type OnlineExamItem, STUDENT_PROFILE } from '../data/portalData';

interface OnlineExamSimulatorProps {
  exam: OnlineExamItem;
  onClose: () => void;
  onComplete: (examId: string, obtainedMarks: number) => void;
}

export const OnlineExamSimulator: React.FC<OnlineExamSimulatorProps> = ({
  exam,
  onClose,
  onComplete,
}) => {
  const questions = exam.questions ?? [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted]);

  const handleSubmit = () => {
    if (submitted) return;
    let total = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctIndex) {
        total += q.marks;
      }
    }
    setScore(total);
    setSubmitted(true);
    onComplete(exam.id, total);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const currentQ = questions[currentIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Top Proctoring & University Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0B2545] px-5 py-3.5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1">
              <img
                src="/uu-logo.webp"
                alt="Uttaranchal University"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-medium text-sky-200">
                Uttaranchal University • Online Examination System
              </p>
              <h3 className="text-sm font-bold sm:text-base">{exam.title}</h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
              <Camera className="h-3.5 w-3.5" /> Webcam Active
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
              <Mic className="h-3.5 w-3.5" /> Mic OK
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 px-2.5 py-1 text-xs font-medium text-sky-200 ring-1 ring-sky-400/30">
              <Lock className="h-3.5 w-3.5" /> Tab-Lock
            </span>
            {!submitted && (
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-sm font-bold ${
                  secondsLeft < 120
                    ? 'bg-rose-600 text-white'
                    : 'bg-white/10 text-amber-300'
                }`}
              >
                <Clock className="h-4 w-4" />
                {formatTime(secondsLeft)}
              </div>
            )}
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              title="Close Exam Window"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="mx-auto max-w-2xl space-y-6">
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-sky-50 p-6 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg">
                  <Award className="h-7 w-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">
                  Online Test Submitted Successfully!
                </h4>
                <p className="mt-1 text-sm text-slate-600">
                  Candidate: <span className="font-semibold">{STUDENT_PROFILE.name}</span> ({STUDENT_PROFILE.enrollmentNo})
                </p>
                <div className="mt-5 inline-flex items-baseline gap-2 rounded-xl bg-white px-6 py-3 shadow-sm ring-1 ring-slate-200">
                  <span className="text-3xl font-extrabold text-[#0077C8]">
                    {score}
                  </span>
                  <span className="text-base font-semibold text-slate-500">
                    / {exam.totalMarks} Marks
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-emerald-700">
                  Score recorded in your Semester 4 Online Exam Ledger.
                </p>
              </div>

              <div className="space-y-3">
                <h5 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Answer Key & Review
                </h5>
                {questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-4 ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50/40'
                          : 'border-rose-200 bg-rose-50/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900">
                          Q{idx + 1}. {q.question}
                        </p>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            isCorrect
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {isCorrect ? `+${q.marks} Marks` : '0 Marks'}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-600">
                        Your Answer:{' '}
                        <span className="font-semibold text-slate-800">
                          {chosen !== undefined ? q.options[chosen] : 'Not Answered'}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="mt-1 text-xs text-emerald-700">
                          Correct Answer:{' '}
                          <span className="font-semibold">{q.options[q.correctIndex]}</span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={onClose}
                  className="rounded-xl bg-[#0077C8] px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-[#005896]"
                >
                  Return to Online Exam Center
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-4">
            {/* Question Area */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 lg:col-span-3">
              {currentQ && (
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-lg bg-sky-50 px-3 py-1 text-xs font-bold text-[#0077C8]">
                      Question {currentIdx + 1} of {questions.length}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      Marks: {currentQ.marks}
                    </span>
                  </div>

                  <h4 className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
                    {currentQ.question}
                  </h4>

                  <div className="mt-5 space-y-3">
                    {currentQ.options.map((opt, oIdx) => {
                      const selected = answers[currentQ.id] === oIdx;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [currentQ.id]: oIdx }))
                          }
                          className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${
                            selected
                              ? 'border-[#0077C8] bg-sky-50/80 font-semibold text-[#0B2545] ring-2 ring-[#0077C8]/20'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                              selected
                                ? 'border-[#0077C8] bg-[#0077C8] text-white'
                                : 'border-slate-300 text-slate-500'
                            }`}
                          >
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bottom Controls */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      currentQ &&
                      setFlagged((prev) => ({
                        ...prev,
                        [currentQ.id]: !prev[currentQ.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition ${
                      currentQ && flagged[currentQ.id]
                        ? 'border-amber-400 bg-amber-50 text-amber-800'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Flag className="h-4 w-4" />
                    {currentQ && flagged[currentQ.id] ? 'Flagged' : 'Flag'}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {currentIdx < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                      }
                      className="rounded-xl bg-[#0077C8] px-5 py-2 text-sm font-semibold text-white hover:bg-[#005896]"
                    >
                      Save & Next
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Submit Online Exam
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Question Palette */}
            <div className="border-t border-slate-200 bg-slate-50 p-5 lg:border-l lg:border-t-0">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <ShieldCheck className="h-4 w-4 text-[#0077C8]" />
                Question Palette
              </div>
              <div className="grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isFlagged = flagged[q.id];
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`flex h-9 w-full items-center justify-center rounded-lg text-xs font-bold transition ${
                        isCurrent ? 'ring-2 ring-[#0077C8] ring-offset-1' : ''
                      } ${
                        isFlagged
                          ? 'bg-amber-400 text-amber-950'
                          : isAnswered
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-emerald-600" /> Answered (
                  {Object.keys(answers).length})
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-amber-400" /> Flagged (
                  {Object.values(flagged).filter(Boolean).length})
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border border-slate-300 bg-white" />{' '}
                  Not Answered ({questions.length - Object.keys(answers).length})
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <div className="flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                  Online Proctoring Notice
                </div>
                <p className="mt-1 leading-relaxed text-amber-800">
                  Do not switch browser tabs or exit fullscreen during an official
                  end-term online exam.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="mt-4 w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow hover:bg-emerald-700"
              >
                Finish & Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
