'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_EXPERIENCE } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Experiences = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 60%',
                    end: 'bottom 50%',
                    toggleActions: 'restart none none reverse',
                    scrub: 1,
                },
            });

            tl.from('.experience-item', {
                y: 50,
                opacity: 0,
                stagger: 0.3,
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
                    end: 'bottom 20%',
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
        <section className="py-section" id="my-experience">
            <div className="container" ref={containerRef}>
                <SectionTitle title="Experience" />

                <div className="grid gap-14">
                    {MY_EXPERIENCE.map((item) => (
                        <article
                            key={item.company}
                            className="experience-item relative border-l border-border pl-6 md:pl-10"
                        >
                            <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-primary" />

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                                <span className="text-foreground">
                                    {item.company}
                                </span>
                                <span className="size-1 rounded-full bg-border" />
                                <span>{item.duration}</span>
                            </div>

                            <h3 className="text-4xl md:text-5xl font-anton leading-none mt-4">
                                {item.title}
                            </h3>

                            <p className="mt-6 max-w-[640px] text-lg text-muted-foreground">
                                {item.description}
                            </p>

                            <ul className="mt-5 space-y-2 text-muted-foreground">
                                {item.highlights.map((highlight) => (
                                    <li
                                        key={highlight}
                                        className="flex gap-3"
                                    >
                                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                                        <span>{highlight}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {item.tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experiences;
