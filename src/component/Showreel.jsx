"use client"
import React from 'react'

export default function Showreel() {
    const videoLink = "https://www.youtube.com/embed/HD13eq_Pmp8?si=7HUmEw_lh5Oop4i0";

    return (
        <>
            <section
                id="showreel"
                className="bg-white dark:bg-[#0b1220] text-black dark:text-white py-24 transition-all duration-500"
            >
                <div className="max-w-6xl mx-auto px-6">

                    {/* TOP */}
                    <div className="text-center mb-14">

                        <p className="text-yellow-500/70 tracking-[0.3em] text-sm mb-4">
                            SHOWREEL
                        </p>

                        <h2 className="text-5xl md:text-6xl font-serif leading-tight">
                            A glimpse of my{" "}
                            <span className="text-yellow-500/70">
                                work in motion
                            </span>
                        </h2>
                    </div>

                    {/* VIDEO */}
                    <div className="showreel-video mb-8">

                        <iframe
                            width="560"
                            height="315"
                            src={videoLink}
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            className='w-full h-full rounded-[28px]'
                        ></iframe>

                    </div>

                    {/* STATS */}
                    <div className="grid md:grid-cols-3 gap-6">

                        <div className="showreel-stat">
                            <h3>50+</h3>
                            <p>PROJECTS SHIPPED</p>
                        </div>

                        <div className="showreel-stat">
                            <h3>30+</h3>
                            <p>HAPPY CLIENTS</p>
                        </div>

                        <div className="showreel-stat">
                            <h3>5+</h3>
                            <p>YEARS EXPERIENCE</p>
                        </div>

                    </div>
                </div>
            </section>

        </>
    )
}
