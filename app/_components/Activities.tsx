import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import { ACTIVITIES } from '@/lib/data';

const Activities = () => {
    return (
        <section className="pb-section" id="activities">
            <div className="container">
                <SectionTitle title="Activities" />

                {ACTIVITIES.map((activity) => (
                    <Reveal key={activity.title}>
                        <div className="rounded-lg border border-border/70 bg-gradient-to-br from-primary/10 via-background-light/40 to-secondary/10 p-7 md:p-10">
                            <h3 className="text-3xl md:text-4xl font-anton leading-none">
                                {activity.title}
                            </h3>
                            <p className="mt-5 max-w-[680px] text-lg text-muted-foreground">
                                {activity.description}
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {activity.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
};

export default Activities;
