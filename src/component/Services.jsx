"use client"
import React from 'react'
import { FaLaptopCode } from "react-icons/fa";
import { FaPencilRuler } from "react-icons/fa";
import { CgSearchLoading } from "react-icons/cg";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { FaChalkboardTeacher } from "react-icons/fa";
import { FaBullhorn } from "react-icons/fa6";

export default function Services() {
    const services = [
        {
            icon: <FaLaptopCode />,
            title: "Web Development",
            desc: "Modern, responsive websites and web apps built with clean, scalable code.",
        },

        {
            icon: <FaPencilRuler />,
            title: "UI / UX Design",
            desc: "Intuitive interfaces grounded in user research and behavioral insight.",
        },

        {
            icon: <CgSearchLoading />,
            title: "Social Research",
            desc: "Qualitative & quantitative studies, surveys, and community insights.",
        },

        {
            icon: <HiOutlineDevicePhoneMobile />,
            title: "Responsive Design",
            desc: "Pixel-perfect experiences that feel native on every device.",
        },

        {
            icon: <FaChalkboardTeacher />,
            title: "Consulting & Training",
            desc: "Workshops on web tech, research methods and digital strategy.",
        },

        {
            icon: <FaBullhorn />,
            title: "Content & SEO",
            desc: "Strategy that pairs storytelling with measurable visibility.",
        },
    ];


    return (
        <>
            <section
                id="services"
                className="bg-white dark:bg-[#0b1220] text-black dark:text-white py-24 relative overflow-hidden transition-all duration-500"
            >
                <div className="max-w-7xl mx-auto px-6">

                    {/* TOP */}
                    <div className="text-center mb-20">

                        <p className="text-yellow-500/70 tracking-[0.3em] text-sm mb-4">
                            WHAT I DO
                        </p>

                        <h2 className="text-5xl md:text-6xl font-serif leading-tight">
                            Services I{" "}
                            <span className="text-yellow-500/70">
                                Offer
                            </span>
                        </h2>
                    </div>

                    {/* SERVICES GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="service-card group"
                            >

                                {/* ICON */}
                                <div className="service-icon">
                                    {service.icon}
                                </div>

                                {/* TITLE */}
                                <h3 className="text-2xl font-serif mb-3 group-hover:text-yellow-500/70 transition duration-300">
                                    {service.title}
                                </h3>

                                {/* DESCRIPTION */}
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed transition-all duration-500">
                                    {service.desc}
                                </p>

                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </>
    )
}
