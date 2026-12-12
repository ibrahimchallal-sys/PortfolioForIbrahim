import type { Metadata } from 'next';
import { Anton, Roboto_Flex } from 'next/font/google';
import { ReactLenis } from 'lenis/react';

import 'lenis/dist/lenis.css';
import './globals.css';
import Footer from '@/components/Footer';
import ScrollProgressIndicator from '@/components/ScrollProgressIndicator';
import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import Preloader from '../components/Preloader';
import StickyEmail from './_components/StickyEmail';
import { SITE_URL } from '@/lib/data';

const antonFont = Anton({
    weight: '400',
    style: 'normal',
    subsets: ['latin'],
    variable: '--font-anton',
});

const robotoFlex = Roboto_Flex({
    weight: ['100', '400', '500', '600', '700', '800'],
    style: 'normal',
    subsets: ['latin'],
    variable: '--font-roboto-flex',
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'Ibrahim Challal — Full Stack Developer',
        template: '%s | Ibrahim Challal',
    },
    description:
        'Portfolio of Ibrahim Challal, a full stack developer and engineering student (IIR) building web experiences with a focus on AI and Machine Learning.',
    keywords: [
        'Ibrahim Challal',
        'Full Stack Developer',
        'Web Developer',
        'Machine Learning',
        'React',
        'Laravel',
        'Python',
        'Casablanca',
        'Morocco',
    ],
    authors: [{ name: 'Ibrahim Challal' }],
    creator: 'Ibrahim Challal',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: SITE_URL,
        siteName: 'Ibrahim Challal',
        title: 'Ibrahim Challal — Full Stack Developer',
        description:
            'Full Stack Developer and engineering student (IIR) building innovative digital experiences through web development, Artificial Intelligence and Machine Learning.',
    },
    twitter: {
        card: 'summary',
        title: 'Ibrahim Challal — Full Stack Developer',
        description:
            'Full Stack Developer and engineering student (IIR) building innovative digital experiences through web development, Artificial Intelligence and Machine Learning.',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${antonFont.variable} ${robotoFlex.variable} antialiased`}
            >
                <ReactLenis
                    root
                    options={{
                        lerp: 0.1,
                        duration: 1.4,
                    }}
                >
                    {/* <a
                        href="https://forms.gle/t73XYJgWD5cJNr6e8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 block bg-black text-center z-[1] text-sm py-2 hover:text-primary transition-all"
                    >
                        Frontend dev? I&apos;ll help you polish your resume —
                        completely free.
                    </a> */}
                    <Navbar />
                    <main>{children}</main>
                    <Footer />

                    <CustomCursor />
                    <Preloader />
                    <ScrollProgressIndicator />
                    <ParticleBackground />
                    <StickyEmail />
                </ReactLenis>
            </body>
        </html>
    );
}
