import { FaArrowRight, FaCalendarAlt, FaBriefcase } from "react-icons/fa";
import {
  experienceData,
  experienceLearnings,
} from "../data/experienceData";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full min-h-screen bg-transparent text-white px-4 sm:px-6 lg:px-10 py-24 md:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute w-[500px] h-[500px] rounded-full bg-blue-500/[0.025] blur-[130px] right-0 top-1/3" />

      <div className="relative max-w-[1450px] mx-auto">
        <div className="mb-12 md:mb-16">
          <p className="font-mono text-xs md:text-sm tracking-[0.3em] text-cyan-400 mb-3">
            / EXPERIENCE
          </p>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Where I've Worked.
              </h1>
              <p className="mt-4 text-gray-500 max-w-2xl text-sm md:text-base leading-relaxed">
                My experience applying what I've learned in a real-world
                development environment.
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-gray-500">
              <span className="w-2 h-2 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
              EXPERIENCE.LOG
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-[32px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/30 to-transparent" />

          <div className="flex flex-col gap-8">
            {experienceData.map((experience) => (
              <article
                className="relative md:pl-20"
                key={experience.code}
              >
                <div className="hidden md:flex absolute left-[16px] top-8 w-8 h-8 rounded-full bg-[#080b0f] border border-cyan-400/60 items-center justify-center z-10">
                  <div className="w-2 h-2 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                </div>

                <div className="rounded-2xl p-[1.5px] bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500">
                  <div className="rounded-[15px] bg-[#080b0f]/95 overflow-hidden">
                    <div className="border-b border-white/[0.08] px-6 md:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] flex items-center justify-center text-cyan-400">
                          <FaBriefcase />
                        </div>
                        <div>
                          <p className="text-[10px] tracking-[0.25em] uppercase text-cyan-400 font-mono mb-1">
                            {experience.category}
                          </p>
                          <p className="text-xs text-gray-600 font-mono">
                            {experience.code}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                        <FaCalendarAlt className="text-cyan-400" />
                        <span>{experience.employmentType}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 lg:p-10">
                      <div className="lg:col-span-5">
                        <p className="text-xs text-gray-600 font-mono mb-3">
                          POSITION
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                          {experience.role}
                        </h2>

                        <div className="flex items-start gap-2 text-cyan-400 text-sm mb-7">
                          <img
                            src={experience.companyLogo}
                            alt={experience.companyLogoAlt}
                            className="w-15 h-15 rounded-full"
                          />
                          <span className="font-semibold flex items-center pt-5">
                            {experience.company}
                          </span>
                        </div>

                        <div className="border-l border-cyan-400/30 pl-4">
                          <p className="text-sm text-gray-400 leading-relaxed">
                            {experience.summary}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-7">
                        <p className="text-xs text-gray-600 font-mono mb-5">
                          WHAT I WORKED ON
                        </p>

                        <div className="space-y-5">
                          {experience.responsibilities.map((responsibility) => {
                            const Icon = responsibility.icon;

                            return (
                              <div
                                className="flex gap-4"
                                key={responsibility.title}
                              >
                                <div
                                  className={`shrink-0 w-10 h-10 rounded-lg border flex items-center justify-center ${responsibility.iconContainerClass}`}
                                >
                                  <Icon />
                                </div>
                                <div>
                                  <h3 className="text-sm font-semibold mb-1">
                                    {responsibility.title}
                                  </h3>
                                  <p className="text-sm text-gray-500 leading-relaxed">
                                    {responsibility.description}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-white/[0.08] px-6 md:px-8 lg:px-10 py-5 bg-white/[0.015] flex flex-wrap items-center gap-3">
                      <span className="text-[10px] text-gray-600 tracking-[0.2em] font-mono mr-2">
                        STACK
                      </span>

                      {experience.technologies.map((technology) => {
                        const Icon = technology.icon;

                        return (
                          <div
                            className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs text-gray-400 whitespace-nowrap"
                            key={technology.name}
                          >
                            <span className={technology.color}>
                              <Icon />
                            </span>
                            {technology.name}
                          </div>
                        );
                      })}

                      <a
                        href={experience.platformUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group ml-auto shrink-0 inline-flex items-center gap-2 border border-cyan-400/30 bg-cyan-400/[0.03] px-4 py-2 rounded-lg text-xs font-mono tracking-wider text-cyan-400 transition-all duration-300 hover:bg-cyan-400/10 hover:border-cyan-400/70 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                      >
                        VIEW PLATFORM
                        <FaArrowRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="md:pl-20 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {experienceLearnings.map((learning) => (
                <div
                  className="rounded-xl border border-white/[0.08] bg-[#080b0f]/70 p-5"
                  key={learning.number}
                >
                  <p
                    className={`text-[10px] tracking-[0.2em] ${learning.color} font-mono mb-4`}
                  >
                    {learning.number} / {learning.category}
                  </p>
                  <h3 className="text-sm font-semibold mb-2">
                    {learning.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {learning.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3 font-mono text-[10px] tracking-[0.2em] text-gray-600">
          <span className="text-cyan-400">&gt;</span>
          <span>EXPERIENCE_CONTINUES</span>
          <FaArrowRight className="text-cyan-400" />
        </div>
      </div>
    </section>
  );
}
