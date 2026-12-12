'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_STACK, StackFallbackIcon } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { BrainCircuit, ChartLine, FileSpreadsheet, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import React, { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FALLBACK_ICONS: Record<StackFallbackIcon, LucideIcon> = {
    brain: BrainCircuit,
    chart: ChartLine,
    sheet: FileSpreadsheet,
};

const Skills = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const slideUpEl =
                containerRef.current?.querySelectorAll('.slide-up');

            if (!slideUpEl?.length) return;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                    end: 'top 30%',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up', {
                opacity: 0,
                y: 40,
                ease: 'none',
                stagger: 0.1,
            });
        },
        { scope: containerRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.to(containerRef.current, {
                y: -150,
                opacity: 0,
            });
        },
        { scope: containerRef },
    );

    return (
        <section id="my-stack" ref={containerRef}>
            <div className="container">
                <SectionTitle title="Tech Stack" />

                <div className="space-y-16">
                    {MY_STACK.map((category) => (
                        <div
                            className="grid sm:grid-cols-12 items-start"
                            key={category.title}
                        >
                            <div className="sm:col-span-5 mb-6 sm:mb-0">
                                <p className="slide-up text-4xl md:text-5xl font-anton leading-none text-muted-foreground uppercase">
                                    {category.title}
                                </p>
                            </div>

                            <div className="sm:col-span-7 flex gap-3 flex-wrap">
                                {category.items.map((item) => {
                                    const Fallback = item.fallbackIcon
                                        ? FALLBACK_ICONS[item.fallbackIcon]
                                        : null;

                                    return (
                                        <div
                                            className="slide-up flex gap-3 items-center leading-none rounded-lg border border-border/70 bg-background-light/40 px-4 py-3 hover:border-primary/60 hover:bg-background-light transition-colors"
                                            key={item.name}
                                        >
                                            <div className="size-10 flex items-center justify-center">
                                                {item.icon ? (
                                                    <Image
                                                        src={item.icon}
                                                        alt=""
                                                        width={40}
                                                        height={40}
                                                        className="max-h-10 w-auto"
                                                    />
                                                ) : (
                                                    Fallback && (
                                                        <Fallback
                                                            size={36}
                                                            className="text-primary"
                                                        />
                                                    )
                                                )}
                                            </div>
                                            <span className="text-lg">
                                                {item.name}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
