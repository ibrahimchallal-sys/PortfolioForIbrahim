import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import { CERTIFICATIONS } from '@/lib/data';
import { BadgeCheck } from 'lucide-react';

const Certifications = () => {
    return (
        <section className="pb-section" id="certifications">
            <div className="container">
                <SectionTitle title="Certifications" />

                <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
                    {CERTIFICATIONS.map((certification, index) => (
                        <Reveal
                            key={certification.title}
                            delay={index * 80}
                            className="h-full"
                        >
                            <div className="h-full rounded-lg border border-border/70 bg-background-light/40 p-6 md:p-7 hover:border-primary/60 transition-colors">
                                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                    <BadgeCheck
                                        size={16}
                                        className="text-primary"
                                    />
                                    {certification.issuer}
                                </div>
                                <h3 className="mt-4 text-xl leading-snug">
                                    {certification.title}
                                </h3>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
