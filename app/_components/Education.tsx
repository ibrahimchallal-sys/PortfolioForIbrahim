import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import { EDUCATION } from '@/lib/data';

const Education = () => {
    return (
        <section className="pb-section" id="education">
            <div className="container">
                <SectionTitle title="Education" />

                <div className="grid gap-10 md:gap-12">
                    {EDUCATION.map((item, index) => (
                        <Reveal key={item.institution} delay={index * 80}>
                            <div className="grid md:grid-cols-12 gap-4 md:gap-8 border-t border-border/70 pt-8">
                                <div className="md:col-span-3">
                                    <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                                        {item.period}
                                    </p>
                                    {item.location && (
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            {item.location}
                                        </p>
                                    )}
                                </div>
                                <div className="md:col-span-9">
                                    <h3 className="text-2xl md:text-3xl leading-tight">
                                        {item.institution}
                                    </h3>
                                    <p className="mt-2 text-muted-foreground">
                                        {item.degree}
                                    </p>
                                    {item.note && (
                                        <span className="inline-block mt-4 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs uppercase tracking-wider text-primary">
                                            {item.note}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
