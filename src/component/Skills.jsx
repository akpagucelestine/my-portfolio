"use client"
import React from 'react'
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";
import { FaGitAlt } from "react-icons/fa";
import { FaFigma } from "react-icons/fa";
import { FaCode } from "react-icons/fa";
import { IoIosPeople } from "react-icons/io";

export default function Skills() {
  const webSkills = [
    { name: "HTML5", icon: <FaHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "Tailwind CSS", icon: <RiTailwindCssFill /> },
    { name: "React", icon: <FaReact /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "TypeScript" },
    { name: "Git & GitHub", icon: <FaGitAlt /> },
    { name: "Responsive UI" },
    { name: "REST APIs" },
    { name: "SEO" },
    { name: "Figma", icon: <FaFigma /> },
  ];

  const sociologySkills = [
    "Social Research",
    "Qualitative Methods",
    "Quantitative Analysis",
    "Community Studies",
    "Policy Analysis",
    "Cultural Studies",
    "Survey Design",
    "Field Work",
    "Statistical Modelling",
    "Public Speaking",
    "Report Writing",
  ];


  return (
    <>
      <section
        id="skills"
        className="bg-white dark:bg-[#0b1220] text-black dark:text-white py-24 relative overflow-hidden transition-all duration-500"
      >
        <div className="max-w-7xl mx-auto px-6">

          {/* TOP TITLE */}
          <div className="text-center mb-16">
            <p className="text-yellow-500/70 tracking-[0.3em] text-sm mb-4">
              MY TOOLBOX
            </p>

            <h2 className="text-5xl md:text-6xl font-serif leading-tight">
              Skills &{" "}
              <span className="text-yellow-500/70">
                Expertise
              </span>
            </h2>
          </div>

          {/* GRID */}
          <div className="grid lg:grid-cols-2 gap-10 mb-16">

            {/* WEB DEV */}
            <div className="skill-card">

              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-yellow-500/70 flex items-center justify-center text-3xl text-black">
                  <FaCode />
                </div>

                <h3 className="text-4xl font-serif">
                  Web Development
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-4">
                {webSkills.map((skill, index) => (
                  <div
                    key={index}
                    className="skill-pill"
                  >
                    {skill.icon && (
                      <span className="text-lg">
                        {skill.icon}
                      </span>
                    )}

                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SOCIOLOGY */}
            <div className="skill-card">

              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-yellow-500/70 flex items-center justify-center text-3xl text-black">
                  <IoIosPeople />
                </div>

                <h3 className="text-4xl font-serif">
                  Sociology
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-4">
                {sociologySkills.map((skill, index) => (
                  <div
                    key={index}
                    className="skill-pill"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PROGRESS BARS */}
          <div className="grid md:grid-cols-2 gap-10">

            {/* LEFT */}
            <div className="space-y-8">

              <div>
                <div className="flex justify-between mb-2">
                  <span>Frontend Development</span>
                  <span>85%</span>
                </div>

                <div className="w-full h-3 bg-gray-300 dark:bg-gray-800 transition-all duration-500 rounded-full overflow-hidden">
                  <div className="h-full w-[95%] bg-yellow-500/70 rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>UI / UX Design</span>
                  <span>40%</span>
                </div>

                <div className="w-full h-3 bg-gray-300 dark:bg-gray-800 transition-all duration-500 rounded-full overflow-hidden">
                  <div className="h-full w-[88%] bg-yellow-500/70 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-8">

              <div>
                <div className="flex justify-between mb-2">
                  <span>Social Research</span>
                  <span>75%</span>
                </div>

                <div className="w-full h-3 bg-gray-300 dark:bg-gray-800 transition-all duration-500 rounded-full overflow-hidden">
                  <div className="h-full w-[92%] bg-yellow-500/70 rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>Backend & APIs</span>
                  <span>40%</span>
                </div>

                <div className="w-full h-3 bg-gray-300 dark:bg-gray-800 transition-all duration-500 rounded-full overflow-hidden">
                  <div className="h-full w-[80%] bg-yellow-500/70 rounded-full"></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </>
  )
}
