'use client';
import ArrowAnimation from '@/components/ArrowAnimation';
import Button from '@/components/Button';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Github, Instagram, Linkedin, MapPin } from 'lucide-react';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SOCIAL_ICONS = {
    github: Github,
    linkedin: Linkedin,
    instagram: Instagram,
} as const;

const Banner = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    // move the content a little up on scroll
    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 70%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.fromTo(
                '.slide-up-and-fade',
                { y: 0 },
                { y: -150, opacity: 0, stagger: 0.02 },
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="relative overflow-hidden" id="banner">
            <ArrowAnimation />
            <div
                className="container h-[100svh] min-h-[600px] max-md:pb-10 flex justify-between items-center max-md:flex-col"
                ref={containerRef}
            >
                <div className="max-md:grow max-md:flex flex-col justify-center items-start max-w-[600px] py-24">
                    <p className="slide-up-and-fade text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">
                        Hi, I&apos;m {GENERAL_INFO.name}
                    </p>
                    <h1 className="banner-title slide-up-and-fade leading-[.95] text-6xl sm:text-[80px] font-anton">
                        <span className="text-primary">FULL-STACK</span>
                        <br /> <span className="ml-4">DEVELOPER</span>
                    </h1>
                    <p className="banner-description slide-up-and-fade mt-6 text-lg text-muted-foreground">
                        Full Stack Developer &amp; Engineering Student (IIR)
                        building innovative digital experiences through web
                        development, Artificial Intelligence and Machine
                        Learning.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mt-9">
                        <Button
                            as="link"
                            href="/#about-me"
                            variant="primary"
                            className="banner-button slide-up-and-fade"
                        >
                            About Me
                        </Button>
                        <Button
                            as="link"
                            href="/#contact"
                            variant="secondary"
                            className="banner-button slide-up-and-fade"
                        >
                            Contact Me
                        </Button>
                    </div>

                    <div className="flex items-center gap-5 mt-10 slide-up-and-fade">
                        {SOCIAL_LINKS.map((link) => {
                            const Icon =
                                SOCIAL_ICONS[
                                    link.name as keyof typeof SOCIAL_ICONS
                                ];
                            return (
                                <a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    aria-label={`${link.name} profile`}
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                >
                                    <Icon size={22} />
                                </a>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2 mt-6 slide-up-and-fade">
                        <MapPin size={14} className="text-primary" />
                        <span className="text-sm text-muted-foreground">
                            {GENERAL_INFO.location}
                        </span>
                    </div>
                </div>

                <div className="hidden md:flex md:absolute bottom-[10%] right-[4%] md:flex-col gap-8 text-right">
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            2026
                        </h5>
                        <p className="text-muted-foreground">
                            AI Internship at Marsa Maroc
                        </p>
                    </div>
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            04
                        </h5>
                        <p className="text-muted-foreground">
                            Featured Projects
                        </p>
                    </div>
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            B2
                        </h5>
                        <p className="text-muted-foreground">
                            French &amp; English
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
