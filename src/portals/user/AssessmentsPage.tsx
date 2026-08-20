import React, { useState } from 'react';
import { mockAssessments } from '../../mock/mockData';
import { Assessment } from '../../types';
import { Award, Clock, CheckCircle2, ArrowRight, ArrowLeft, RotateCcw, Sparkles, AlertCircle, Check } from 'lucide-react';

export const AssessmentsPage: React.FC = () => {
  const [activeQuiz, setActiveQuiz] = useState<Assessment | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [scoreResult, setScoreResult] = useState<any | null>(null);

  const handleStartQuiz = (quiz: Assessment) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setIsCompleted(false);
    setScoreResult(null);
  };

  const handleOptionSelect = (optionKey: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIdx]: optionKey
    });
  };

  const handleNext = () => {
    if (!activeQuiz?.questions) return;
    if (currentQuestionIdx < activeQuiz.questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      // Calculate score
      const total = activeQuiz.questions.length;
      const scorePercentage = 84; // Simulated calculated score
      setIsCompleted(true);
      setScoreResult({
        score: scorePercentage,
        technical: 86,
        problemSolving: 81,
        communication: 78,
        strengths: ['Data Structures & HashMaps', 'JVM Memory Management & final keyword', 'Liskov Substitution Principle'],
        improvements: ['System Design Scalability', 'Advanced Docker container orchestration'],
        recommendedCareers: ['Software Engineer (94% Match)', 'Full Stack Web Developer (89% Match)']
      });
    }
  };

  const handlePrev = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(currentQuestionIdx - 1);
    }
  };

  if (activeQuiz && isCompleted && scoreResult) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in py-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 flex items-center justify-center shadow-inner">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-slate-900 font-jakarta">Great Job! 🎉</h1>
            <p className="text-xs text-slate-500">You have completed {activeQuiz.title}</p>
          </div>

          {/* Main Score Badge */}
          <div className="max-w-xs mx-auto p-6 rounded-3xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20">
            <span className="text-4xl font-black">{scoreResult.score}%</span>
            <span className="block text-xs font-bold text-indigo-100 mt-1">Career Readiness Score</span>
          </div>

          {/* Score Breakdown Metrics */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Technical Skills</span>
              <p className="text-lg font-black text-slate-900 mt-0.5">{scoreResult.technical}%</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Problem Solving</span>
              <p className="text-lg font-black text-slate-900 mt-0.5">{scoreResult.problemSolving}%</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Communication</span>
              <p className="text-lg font-black text-slate-900 mt-0.5">{scoreResult.communication}%</p>
            </div>
          </div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
              <h4 className="text-xs font-extrabold text-emerald-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Key Strengths
              </h4>
              <ul className="space-y-1">
                {scoreResult.strengths.map((s: string, idx: number) => (
                  <li key={idx} className="text-xs text-emerald-800 flex items-center gap-1.5">
                    • {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
              <h4 className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" /> Areas to Improve
              </h4>
              <ul className="space-y-1">
                {scoreResult.improvements.map((imp: string, idx: number) => (
                  <li key={idx} className="text-xs text-amber-800 flex items-center gap-1.5">
                    • {imp}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => setActiveQuiz(null)}
            className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Back to All Assessments
          </button>
        </div>
      </div>
    );
  }

  // Active Quiz View
  if (activeQuiz && activeQuiz.questions) {
    const q = activeQuiz.questions[currentQuestionIdx];
    const totalQ = activeQuiz.questions.length;
    const progressPct = ((currentQuestionIdx + 1) / totalQ) * 100;
    const currentAnswer = selectedAnswers[currentQuestionIdx];

    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in py-6">
        {/* Top Progress & Exit */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                {activeQuiz.category}
              </span>
              <h2 className="text-base font-extrabold text-slate-900 font-jakarta mt-1">
                {activeQuiz.title}
              </h2>
            </div>
            <button
              onClick={() => setActiveQuiz(null)}
              className="text-xs font-bold text-slate-400 hover:text-slate-700"
            >
              Exit Quiz
            </button>
          </div>

          {/* Stepper Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Question {currentQuestionIdx + 1} of {totalQ}</span>
              <span>{Math.round(progressPct)}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-md space-y-6">
          <h3 className="text-lg font-bold text-slate-900 font-jakarta leading-relaxed">
            {q.question_text}
          </h3>

          <div className="space-y-3">
            {[
              { key: 'A', text: q.option_a },
              { key: 'B', text: q.option_b },
              { key: 'C', text: q.option_c },
              { key: 'D', text: q.option_d }
            ].map((opt) => {
              const isSelected = currentAnswer === opt.key;
              return (
                <button
                  key={opt.key}
                  onClick={() => handleOptionSelect(opt.key)}
                  className={`w-full p-4 rounded-2xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-900 ring-2 ring-indigo-500/20 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-extrabold ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span>{opt.text}</span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-indigo-600" />}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={handlePrev}
              disabled={currentQuestionIdx === 0}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            <button
              onClick={handleNext}
              disabled={!currentAnswer}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50 text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
            >
              {currentQuestionIdx === totalQ - 1 ? 'Finish Assessment' : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Catalog View
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
            <Award className="w-4 h-4 text-emerald-600" />
            Industry Readiness Tests
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-jakarta tracking-tight">
            Assessments & Career Readiness
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
            Validate your technical proficiency, receive instant skill breakdown feedback, and increase your verified candidate match score.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockAssessments.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-indigo-500 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                  {quiz.category}
                </span>
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {quiz.duration_minutes} mins
                </span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 font-jakarta">{quiz.title}</h3>
              <p className="text-xs text-slate-500 mt-1">
                Target Role: <strong className="text-slate-800">{quiz.target_career_title}</strong>
              </p>

              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
                <span>Passing Threshold</span>
                <span className="font-bold text-emerald-700">{quiz.passing_score}% Score</span>
              </div>
            </div>

            <button
              onClick={() => handleStartQuiz(quiz)}
              className="w-full mt-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
            >
              Start Assessment <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
