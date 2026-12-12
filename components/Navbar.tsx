'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { MoveUpRight } from 'lucide-react';
import Link from 'next/link';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';

const COLORS = [
    'bg-violet-500 text-white',
    'bg-blue-500 text-white',
    'bg-cyan-500 text-black',
    'bg-indigo-500 text-white',
    'bg-sky-500 text-black',
    'bg-fuchsia-500 text-white',
];

const MENU_LINKS = [
    {
        name: 'Home',
        url: '/',
    },
    {
        name: 'About Me',
        url: '/#about-me',
    },
    {
        name: 'Skills',
        url: '/#my-stack',
    },
    {
        name: 'Experience',
        url: '/#my-experience',
    },
    {
        name: 'Projects',
        url: '/#selected-projects',
    },
    {
        name: 'Education',
        url: '/#education',
    },
    {
        name: 'Certifications',
        url: '/#certifications',
    },
    {
        name: 'Contact',
        url: '/#contact',
    },
];

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <>
            <div className="sticky top-0 z-[4]">
                <Link
                    href="/"
                    onClick={closeMenu}
                    className={cn(
                        'absolute top-3 left-3 md:left-6 z-[2] font-anton text-xl leading-none tracking-wide rounded-full bg-background/95 backdrop-blur-md px-4 py-3 transition-opacity',
                        {
                            'opacity-0 pointer-events-none': isMenuOpen,
                        },
                    )}
                >
                    IBRAHIM
                    <span className="text-primary">.</span>
                </Link>
                <button
                    className={cn(
                        'group size-12 rounded-full bg-background/95 backdrop-blur-md absolute top-3 right-3 md:right-6 z-[2]',
                    )}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="site-menu"
                >
                    <span
                        className={cn(
                            'inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 -translate-y-[5px] ',
                            {
                                'rotate-45 -translate-y-1/2': isMenuOpen,
                                'md:group-hover:rotate-12': !isMenuOpen,
                            },
                        )}
                    ></span>
                    <span
                        className={cn(
                            'inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 translate-y-[5px] ',
                            {
                                '-rotate-45 -translate-y-1/2': isMenuOpen,
                                'md:group-hover:-rotate-12': !isMenuOpen,
                            },
                        )}
                    ></span>
                </button>
            </div>

            <div
                className={cn(
                    'overlay fixed inset-0 z-[2] bg-black/70 transition-all duration-150',
                    {
                        'opacity-0 invisible pointer-events-none': !isMenuOpen,
                    },
                )}
                onClick={closeMenu}
            ></div>

            <div
                id="site-menu"
                className={cn(
                    'fixed top-0 right-0 h-[100dvh] w-[500px] max-w-[calc(100vw-3rem)] transform translate-x-full transition-transform duration-700 z-[3] overflow-y-auto gap-y-8',
                    'flex flex-col justify-start [@media(min-height:820px)]:justify-center py-16',
                    { 'translate-x-0': isMenuOpen },
                )}
            >
                <div
                    className={cn(
                        'fixed inset-0 scale-150 translate-x-1/2 rounded-[50%] bg-background-light duration-700 delay-150 z-[-1]',
                        {
                            'translate-x-0': isMenuOpen,
                        },
                    )}
                ></div>

                <div className="w-full max-w-[300px] mx-8 sm:mx-auto shrink-0">
                    <Link
                        href="/"
                        onClick={closeMenu}
                        className="inline-block leading-none"
                    >
                        <span className="font-anton text-3xl">
                            IBRAHIM CHALLAL
                            <span className="text-primary">.</span>
                        </span>
                        <span className="block text-[11px] uppercase tracking-[0.25em] text-muted-foreground mt-2">
                            Full Stack Developer
                        </span>
                    </Link>
                </div>

                <div className="w-full max-w-[300px] mx-8 sm:mx-auto shrink-0">
                    <div className="flex gap-8 lg:justify-between max-lg:flex-col">
                        <div className="">
                            <p className="text-muted-foreground mb-4 md:mb-5">
                                MENU
                            </p>
                            <ul className="space-y-2">
                                {MENU_LINKS.map((link, idx) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.url}
                                            onClick={closeMenu}
                                            className="group text-lg flex items-center gap-3"
                                        >
                                            <span
                                                className={cn(
                                                    'size-3 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-[200%] transition-all',
                                                    COLORS[
                                                        idx % COLORS.length
                                                    ],
                                                )}
                                            >
                                                <MoveUpRight
                                                    size={7}
                                                    className="scale-0 group-hover:scale-100 transition-all"
                                                />
                                            </span>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="">
                            <p className="text-muted-foreground mb-4 md:mb-5">
                                SOCIAL
                            </p>
                            <ul className="space-y-2">
                                {SOCIAL_LINKS.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="text-lg capitalize hover:underline"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="w-full max-w-[300px] mx-8 sm:mx-auto shrink-0">
                    <p className="text-muted-foreground mb-3">GET IN TOUCH</p>
                    <a
                        href={`mailto:${GENERAL_INFO.email}`}
                        className="block hover:text-primary transition-colors"
                    >
                        {GENERAL_INFO.email}
                    </a>
                    <a
                        href={`tel:${GENERAL_INFO.phoneHref}`}
                        className="block mt-1 text-muted-foreground hover:text-primary transition-colors"
                    >
                        {GENERAL_INFO.phone}
                    </a>
                </div>
            </div>
        </>
    );
};

export default Navbar;
