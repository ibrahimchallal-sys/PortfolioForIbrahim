import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import Link from 'next/link';

const NAV_LINKS = [
    { name: 'About', url: '/#about-me' },
    { name: 'Skills', url: '/#my-stack' },
    { name: 'Projects', url: '/#selected-projects' },
    { name: 'Certifications', url: '/#certifications' },
    { name: 'Contact', url: '/#contact' },
];

const Footer = () => {
    return (
        <footer className="pt-14 pb-8 border-t border-border/60">
            <div className="container">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                    <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
                            {GENERAL_INFO.name}
                        </p>
                        <a
                            href={`mailto:${GENERAL_INFO.email}`}
                            className="text-2xl sm:text-4xl font-anton leading-none hover:text-primary transition-colors"
                        >
                            {GENERAL_INFO.email}
                        </a>
                        <p className="mt-4 text-muted-foreground">
                            {GENERAL_INFO.location}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-x-16 gap-y-8">
                        <div>
                            <p className="text-muted-foreground mb-4">
                                NAVIGATION
                            </p>
                            <ul className="space-y-2">
                                {NAV_LINKS.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.url}
                                            className="hover:text-primary transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="text-muted-foreground mb-4">SOCIAL</p>
                            <ul className="space-y-2">
                                {SOCIAL_LINKS.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="capitalize hover:text-primary transition-colors"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-5 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} Ibrahim Challal</p>
                    <p>Designed &amp; Developed by Ibrahim Challal</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
