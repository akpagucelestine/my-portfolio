"use client"
import React, { useEffect, useRef, useState } from 'react'
import { IoMdArrowRoundUp } from "react-icons/io";
import { LiaLaptopCodeSolid } from "react-icons/lia";
import { IoIosPeople } from "react-icons/io";
import { HiArrowDownTray } from "react-icons/hi2";

export default function About() {
    const [showTop, setShowTop] = useState(false);
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowTop(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                }
            },
            {
                threshold: 0.2, // triggers when 20% is visible
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);



    return (
        <>
            <section
                id="about"
                ref={sectionRef}
                className={`bg-white dark:bg-[#081225] text-black dark:text-white py-24 relative transition-all duration-500 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                    }`}
            >

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

                    {/* LEFT IMAGE */}
                    <div className="relative max-w-md w-full mx-auto">

                        <div className="rounded-[30px] border border-yellow-500/70 p-1 shadow-[0_0_40px_rgba(234,179,8,0.15)]">
                            <img
                                src="/mypicture.jpeg"
                                alt=""
                                className="rounded-[30px] w-full h-[500px] object-cover"
                            />
                        </div>

                        {/* Overlay Text */}
                        <div className="absolute bottom-6 left-6">
                            <h3 className="text-lg font-semibold">
                                A.C. Azoshubel
                            </h3>
                            <p className="text-xs text-yellow-500/70 tracking-widest">
                                DEVELOPER x SOCIOLOGIST
                            </p>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -top-6 -right-6 bg-[#0f1b2e] border border-yellow-200 w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-lg">
                            <span className="text-yellow-500/70 font-bold text-lg">50+</span>
                            <span className="text-[10px]">PROJECTS</span>
                        </div>

                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="animate-zoom-in">

                        <p className="text-yellow-500/70 tracking-[0.3em] text-sm mb-3">
                            ABOUT ME
                        </p>

                        <h2 className="text-4xl md:text-5xl w-100% font-serif mb-6 leading-tight">
                            Two disciplines.{" "}
                            <span className="text-yellow-500/70">One vision.</span>
                        </h2>

                        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                            I live at the intersection of{" "}
                            <span className="text-black dark:text-white font-semibold">
                                technology and humanity
                            </span>. As a Web Developer, I design and build performant, accessible interfaces with modern tooling. As a Sociologist, I study how people, communities and cultures interact with the systems around them.
                        </p>

                        <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                            That dual lens lets me ship products that aren't just functional — they're <i>meaningful</i>. From research to deployment, I bring empathy, evidence and elegant code to every project.
                        </p>

                        {/* CARDS */}
                        <div className="grid md:grid-cols-2 gap-6 mb-8">

                            <div className="group border border-gray-700 rounded-2xl p-6 transition-all duration-300 hover:border-yellow-500/70 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(234,179,8,0.1)]">
                                <h3 className="font-semibold mb-2 group-hover:text-yellow-500/70 transition">
                                    <LiaLaptopCodeSolid className='text-yellow-500/70 text-[35px] font-bold' /> Web Developer
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    Building fast, modern, accessible web apps end-to-end.
                                </p>
                            </div>

                            <div className="group border border-gray-700 rounded-2xl p-6 transition-all duration-300 hover:border-yellow-500/70 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(234,179,8,0.1)]">
                                <h3 className="font-semibold mb-2 group-hover:text-yellow-500/70 transition">
                                    <IoIosPeople className='text-yellow-500/70 text-[35px] font-bold' /> Sociologist
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    Researching society, behavior, culture and policy.
                                </p>
                            </div>

                        </div>

                        {/* DOWNLOAD */}
                        <a
                            href="#"
                            className="text-yellow-500/70 font-medium flex items-center gap-2 hover:gap-3 transition-all"
                        >
                            Download CV <HiArrowDownTray className='text-yellow-500/70 font-bolder text-[20px]' />
                        </a>

                    </div>
                </div>

                {/* SCROLL TO TOP */}
                {/* {showTop && (
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="fixed bottom-6 right-6 w-12 h-12 bg-yellow-200 text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
                    >
                        <IoMdArrowRoundUp />
                    </button>
                )} */}

            </section>
        </>
    )
}
