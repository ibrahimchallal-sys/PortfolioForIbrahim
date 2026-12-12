import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import { LANGUAGES } from '@/lib/data';
import { cn } from '@/lib/utils';

const Languages = () => {
    return (
        <section className="pb-section" id="languages">
            <div className="container">
                <SectionTitle title="Languages" />

                <div className="grid sm:grid-cols-3 gap-4 md:gap-5">
                    {LANGUAGES.map((language, index) => (
                        <Reveal
                            key={language.name}
                            delay={index * 80}
                            className="h-full"
                        >
                            <div className="h-full rounded-lg border border-border/70 bg-background-light/40 p-6 md:p-7">
                                <h3 className="text-2xl font-anton leading-none">
                                    {language.name}
                                </h3>
                                <p className="mt-3 text-muted-foreground">
                                    {language.level}
                                </p>
                                <div
                                    className="mt-5 flex gap-1.5"
                                    role="img"
                                    aria-label={`${language.level} proficiency`}
                                >
                                    {[0, 1, 2].map((dot) => (
                                        <span
                                            key={dot}
                                            className={cn(
                                                'h-1.5 flex-1 rounded-full',
                                                dot < language.dots
                                                    ? 'bg-primary'
                                                    : 'bg-border',
                                            )}
                                        />
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Languages;
