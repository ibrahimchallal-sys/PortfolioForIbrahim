'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
    const container = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 70%',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up-and-fade', {
                y: 150,
                opacity: 0,
                stagger: 0.05,
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.5,
                },
            });

            tl.to('.slide-up-and-fade', {
                y: -150,
                opacity: 0,
                stagger: 0.02,
            });
        },
        { scope: container },
    );

    return (
        <section className="pb-section" id="about-me">
            <div className="container" ref={container}>
                <h2 className="text-4xl md:text-6xl font-thin mb-20 slide-up-and-fade">
                    I care about building software that is useful, well
                    crafted, and grounded in real-world problems.
                </h2>

                <p className="pb-3 border-b text-muted-foreground slide-up-and-fade">
                    This is me.
                </p>

                <div className="grid md:grid-cols-12 mt-9">
                    <div className="md:col-span-5">
                        <p className="text-5xl slide-up-and-fade">
                            Hi, I&apos;m Ibrahim.
                        </p>
                    </div>
                    <div className="md:col-span-7">
                        <div className="text-lg text-muted-foreground max-w-[480px]">
                            <p className="slide-up-and-fade">
                                I&apos;m Ibrahim Challal, a full stack developer
                                and third-year engineering student at EMSI,
                                specializing in Infrastructure, Information and
                                Networks (IIR). I work across the stack — React
                                and Tailwind on the front end, Laravel, Symfony,
                                Python and Node.js on the back end — and I enjoy
                                turning ideas into fast, intuitive products.
                            </p>
                            <p className="mt-3 slide-up-and-fade">
                                I&apos;m especially drawn to Artificial
                                Intelligence and Machine Learning. My experience
                                includes full-stack web development, database
                                management and AI projects in professional
                                environments, where I analyzed real-world data
                                and contributed to predictive models.
                            </p>
                            <p className="mt-3 slide-up-and-fade">
                                I&apos;m curious, rigorous and adaptable. I like
                                learning new technologies, taking on challenging
                                projects and working with people who care about
                                doing things properly. My goal is to keep
                                growing as an engineer and to build technology
                                that creates real value for its users.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
