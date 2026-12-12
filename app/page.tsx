import AboutMe from './_components/AboutMe';
import Banner from './_components/Banner';
import Experiences from './_components/Experiences';
import Skills from './_components/Skills';
import ProjectList from './_components/ProjectList';
import Education from './_components/Education';
import Certifications from './_components/Certifications';
import Activities from './_components/Activities';
import Languages from './_components/Languages';
import Contact from './_components/Contact';

export default function Home() {
    return (
        <div>
            <Banner />
            <AboutMe />
            <Skills />
            <Experiences />
            <ProjectList />
            <Education />
            <Certifications />
            <Activities />
            <Languages />
            <Contact />
        </div>
    );
}
