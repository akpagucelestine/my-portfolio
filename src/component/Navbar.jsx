"use client"
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react'
import { IoSunny } from "react-icons/io5";
import { FaMoon } from "react-icons/fa6";


const sections = ["home", "about", "skills", "services", "projects", "showreel", "contact"];

export default function Navbar() {
    const [active, setActive] = useState("home");
    const [dark, setDark] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);

    const indicatorRef = useRef(null);
    const linksRef = useRef([]);

    // Move underline
    const moveIndicator = (index) => {
        const el = linksRef.current[index];
        if (!el || !indicatorRef.current) return;

        indicatorRef.current.style.width = `${el.offsetWidth}px`;
        indicatorRef.current.style.transform = `translate(${el.offsetLeft}px)`;
    };

    // Scroll spy
    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 120;

            sections.forEach((sec, i) => {
                const section = document.getElementById(sec);
                if (
                    section &&
                    section.offsetTop <= scrollPos &&
                    section.offsetTop + section.offsetHeight > scrollPos
                ) {
                    setActive(sec);
                    moveIndicator(i);
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Initial indicator
    useEffect(() => {
        const index = sections.indexOf(active);
        moveIndicator(index);
    }, [active]);

    // Theme toggle
    const toggleTheme = () => {
        document.documentElement.classList.toggle("dark");
        setDark(document.documentElement.classList.contains("dark"));
    };


    return (
        <>
            <nav className='bg-white dark:bg-[#0b1220] fixed top-0 left-0 w-full z-50 transition-all duration-500'>
                <div className='max-w-7xl mx-auto flex items-center justify-between px-6 py-4'>

                    {/* Logo */}
                    <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 rounded-full border-2 border-accent flex items-center justify-between'>
                            <Image className='border rounded-full'
                                src="/logoImage.jpeg"
                                alt="my image"
                                width={300}
                                height={200}
                            />
                        </div>
                        <h1 className='text-black dark:text-white text-xl font-semibold tracking-wide transition-all duration-500'>
                            <span className='text-yellow-500/70'>A.C.</span>Azoshubel
                        </h1>
                    </div>

                    {/* Desktop Nav    */}
                    <ul className="hidden md:flex items-center gap-8 text-gray-300 font-medium relative">
                        {sections.map((sec, i) => (
                            <li key={sec}>
                                <a
                                    href={`#${sec}`}
                                    ref={(el) => (linksRef.current[i] = el)}
                                    onClick={() => setActive(sec)}
                                    className={`relative pb-1 ${active === sec
                                        ? "text-black dark:text-white"
                                        : ""
                                        }`}
                                >
                                    {sec.charAt(0).toUpperCase() + sec.slice(1)}

                                    <span
                                        className={`absolute left-0 bottom-0 h-[2px] bg-accent transition-all duration-300 ${active === sec ? "w-full" : "w-0"
                                            }`}
                                    />
                                </a>
                            </li>
                        ))}

                        {/* Moving indicator */}
                        <div
                            ref={indicatorRef}
                            className="absolute bottom-0 h-[2px] bg-accent transition-all duration-300"
                        />
                    </ul>

                    {/* Right Side (Toggle + Hamburger) */}
                    <div className="flex items-center gap-4 ">

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="w-10 h-10 rounded-full border border-accent flex items-center justify-center text-yellow-500/70 text-lg"
                        >
                            {dark ? <IoSunny /> : <FaMoon />}
                        </button>

                        {/* Hamburger */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="md:hidden text-black dark:text-white text-2xl border rounded-full px-2 py-1 border-yellow-500/70 transition-all duration-500"
                        >
                            {menuOpen ? "✕" : "☰"}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                        }`}
                >
                    <ul className="flex flex-col items-center gap-6 py-6 text-gray-300 bg-white dark:bg-[#0b1220]">
                        {sections.map((sec) => (
                            <li key={sec}>
                                <a
                                    href={`#${sec}`}
                                    onClick={() => {
                                        setActive(sec);
                                        setMenuOpen(false);
                                    }}
                                    className={`text-lg ${active === sec
                                        ? "text-black dark:text-white"
                                        : ""
                                        }`}
                                >
                                    {sec.charAt(0).toUpperCase() + sec.slice(1)}
                                </a>
                            </li>
                        ))}
                    </ul>

                </div>
            </nav>

        </>
    )
}
