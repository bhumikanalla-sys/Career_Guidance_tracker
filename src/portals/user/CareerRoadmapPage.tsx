import React, { useState } from 'react';
import { Compass, CheckCircle2, ArrowRight, BookOpen, Code, Trophy, Sparkles, Layers, X, ExternalLink } from 'lucide-react';

export const CareerRoadmapPage: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<any | null>(null);

  const roadmapSteps = [
    {
      id: 1,
      number: '01',
      title: 'Build Fundamentals',
      subtitle: 'Core Computer Science & Programming',
      status: 'completed',
      match: '100% Completed',
      icon: BookOpen,
      desc: 'Master Object-Oriented Programming, Data Structures, Algorithms, SQL Database design, and OS fundamentals.',
      skills: ['Java', 'Python', 'Data Structures & Algorithms', 'SQL'],
      learning: [
        { title: 'Data Structures & Algorithms Masterclass', provider: 'Coursera', link: '#' },
        { title: 'Relational Database Design with SQL', provider: 'Udemy', link: '#' }
      ]
    },
    {
      id: 2,
      number: '02',
      title: 'Improve & Specialize',
      subtitle: 'Modern Web & Backend Frameworks',
      status: 'completed',
      match: '100% Completed',
      icon: Code,
      desc: 'Learn React 19, TypeScript, REST API architecture, Spring Boot / Express, and CSS design systems.',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
      learning: [
        { title: 'Modern React & TypeScript Architecture', provider: 'Frontend Masters', link: '#' },
        { title: 'Building Scalable Microservices', provider: 'Pluralsight', link: '#' }
      ]
    },
    {
      id: 3,
      number: '03',
      title: 'Build Portfolio Projects',
      subtitle: 'Real-World Production Applications',
      status: 'current',
      match: 'In Progress (75%)',
      icon: Layers,
      desc: 'Deploy full-stack web applications featuring JWT auth, cloud databases, state management, and CI/CD.',
      skills: ['Full Stack Web App', 'GitHub Collaboration', 'Docker Containers'],
      learning: [
        { title: 'Career Guidance Tracker Platform Project', provider: 'GitHub Repo', link: '#' },
        { title: 'Containerizing Node/Java Apps with Docker', provider: 'Docker Docs', link: '#' }
      ]
    },
    {
      id: 4,
      number: '04',
      title: 'Internship & Real Experience',
      subtitle: 'Industry Mentorship & Team Placement',
      status: 'upcoming',
      match: 'Next Step',
      icon: Trophy,
      desc: 'Complete 6-month industry internship or open-source fellowship to demonstrate team productivity.',
      skills: ['Code Review', 'Agile/Scrum', 'Production Debugging'],
      learning: [
        { title: 'Software Engineering Internship Program', provider: 'Acme Systems', link: '#' }
      ]
    },
    {
      id: 5,
      number: '05',
      title: 'Job Ready Software Engineer',
      subtitle: 'High-Growth Tech Career',
      status: 'upcoming',
      match: 'Target Goal',
      icon: Sparkles,
      desc: 'Achieve 90%+ readiness score, pass technical mock interviews, and accept full-time Software Engineer offer.',
      skills: ['System Design', 'Behavioral Interview', 'Salary Negotiation'],
      learning: [
        { title: 'Tech Interview Handbook & System Design', provider: 'CareerPath', link: '#' }
      ]
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
              <Compass className="w-4 h-4 text-indigo-600" />
              Target Goal: Software Engineer (94% Match)
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 font-jakarta">
              Interactive Career Roadmap
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Click any milestone step below to view target skills, learning resources, and project deliverables.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 text-xs font-bold text-slate-700">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span> Completed
            <span className="w-3 h-3 rounded-full bg-indigo-600 inline-block ml-2"></span> Current
            <span className="w-3 h-3 rounded-full bg-slate-300 inline-block ml-2"></span> Upcoming
          </div>
        </div>
      </div>

      {/* Visual Vertical Node Timeline */}
      <div className="relative max-w-4xl mx-auto py-4">
        {/* Vertical line connecting nodes */}
        <div className="absolute left-8 sm:left-1/2 top-10 bottom-10 w-1 bg-slate-200 -translate-x-1/2 hidden sm:block"></div>

        <div className="space-y-8 relative">
          {roadmapSteps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = step.status === 'completed';
            const isCurrent = step.status === 'current';
            const isEven = index % 2 === 0;

            return (
              <div
                key={step.id}
                onClick={() => setSelectedStep(step)}
                className={`relative flex flex-col sm:flex-row items-start cursor-pointer group ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Center Node Circle */}
                <div className="absolute left-8 sm:left-1/2 -translate-x-1/2 z-10 w-14 h-14 rounded-2xl bg-white border-4 flex items-center justify-center shadow-md transition-transform group-hover:scale-110 hidden sm:flex">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs ${
                      isCompleted
                        ? 'bg-emerald-600'
                        : isCurrent
                        ? 'bg-indigo-600 animate-pulse-subtle'
                        : 'bg-slate-300 text-slate-600'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.number}
                  </div>
                </div>

                {/* Content Card */}
                <div className="w-full sm:w-[45%] bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-indigo-500 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-800'
                          : isCurrent
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {step.match}
                    </span>
                    <span className="text-xs font-bold text-slate-400">Step {step.number}</span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Icon className="w-4 h-4 text-indigo-600" /> {step.title}
                  </h3>

                  <p className="text-xs font-semibold text-slate-500 mt-0.5">{step.subtitle}</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{step.desc}</p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600 group-hover:underline">
                    <span>View Step Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Detail Modal Overlay */}
      {selectedStep && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl space-y-6 relative">
            <button
              onClick={() => setSelectedStep(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-bold text-base flex items-center justify-center shadow-md">
                {selectedStep.number}
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  Milestone Details
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 font-jakarta mt-0.5">
                  {selectedStep.title}
                </h2>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{selectedStep.desc}</p>

            {/* Target Skills */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Target Competencies to Acquire
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedStep.skills.map((skill: string, i: number) => (
                  <span
                    key={i}
                    className="text-xs font-bold px-3 py-1 rounded-xl bg-slate-100 text-slate-800 border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Recommended Learning Courses */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Recommended Courses & Projects
              </h4>
              <div className="space-y-2">
                {selectedStep.learning.map((item: any, i: number) => (
                  <a
                    key={i}
                    href={item.link}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-indigo-500 text-xs font-bold text-slate-800 transition-all"
                  >
                    <div>
                      <span className="text-[10px] text-indigo-600 uppercase font-semibold block">
                        {item.provider}
                      </span>
                      {item.title}
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedStep(null)}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all"
            >
              Close Milestone Overview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
