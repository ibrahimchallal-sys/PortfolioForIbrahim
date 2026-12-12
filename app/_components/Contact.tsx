import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import {
    Github,
    Instagram,
    Linkedin,
    Mail,
    MapPin,
    Phone,
    type LucideIcon,
} from 'lucide-react';

interface ContactCard {
    label: string;
    value: string;
    href?: string;
    icon: LucideIcon;
    external?: boolean;
}

const getSocialUrl = (name: string) =>
    SOCIAL_LINKS.find((link) => link.name === name)?.url;

const mailtoHref = `mailto:${GENERAL_INFO.email}?subject=${encodeURIComponent(
    GENERAL_INFO.emailSubject,
)}&body=${encodeURIComponent(GENERAL_INFO.emailBody)}`;

const CONTACT_CARDS: ContactCard[] = [
    {
        label: 'Email',
        value: GENERAL_INFO.email,
        href: mailtoHref,
        icon: Mail,
        external: false,
    },
    {
        label: 'Phone',
        value: GENERAL_INFO.phone,
        href: `tel:${GENERAL_INFO.phoneHref}`,
        icon: Phone,
        external: false,
    },
    {
        label: 'LinkedIn',
        value: 'ibrahim-challal-fullstack-digital',
        href: getSocialUrl('linkedin'),
        icon: Linkedin,
        external: true,
    },
    {
        label: 'GitHub',
        value: 'ibrahimchallal-sys',
        href: getSocialUrl('github'),
        icon: Github,
        external: true,
    },
    {
        label: 'Instagram',
        value: '@heey_ibrahim',
        href: getSocialUrl('instagram'),
        icon: Instagram,
        external: true,
    },
    {
        label: 'Location',
        value: GENERAL_INFO.location,
        icon: MapPin,
        external: false,
    },
];

const Contact = () => {
    return (
        <section className="pb-section" id="contact">
            <div className="container">
                <SectionTitle title="Contact" />

                <Reveal>
                    <div className="grid lg:grid-cols-12 gap-8 items-end">
                        <div className="lg:col-span-8">
                            <h2 className="text-4xl md:text-6xl font-thin leading-tight">
                                Have a project in mind?{' '}
                                <span className="text-primary">
                                    Let&apos;s build something together.
                                </span>
                            </h2>
                            <a
                                href={mailtoHref}
                                className="inline-block mt-8 text-2xl sm:text-4xl font-anton leading-none break-all hover:text-primary transition-colors"
                            >
                                {GENERAL_INFO.email}
                            </a>
                        </div>
                        <p className="lg:col-span-4 text-muted-foreground">
                            The fastest way to reach me is by email or
                            LinkedIn. I&apos;m happy to talk about web
                            development, AI and Machine Learning projects.
                        </p>
                    </div>
                </Reveal>

                <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                    {CONTACT_CARDS.map((card, index) => {
                        const content = (
                            <div className="group h-full rounded-lg border border-border/70 bg-background-light/40 p-6 hover:border-primary/60 transition-colors">
                                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                    <card.icon
                                        size={16}
                                        className="text-primary"
                                    />
                                    {card.label}
                                </div>
                                <p className="mt-4 break-all group-hover:text-primary transition-colors">
                                    {card.value}
                                </p>
                            </div>
                        );

                        return (
                            <Reveal
                                key={card.label}
                                delay={index * 60}
                                className="h-full"
                            >
                                {card.href ? (
                                    <a
                                        href={card.href}
                                        {...(card.external
                                            ? {
                                                  target: '_blank',
                                                  rel: 'noreferrer noopener',
                                              }
                                            : {})}
                                        className="block h-full"
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    content
                                )}
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Contact;
