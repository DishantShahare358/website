import Contact from "../_components/contact";
import DownloadApp from "../_components/section2";
import Hero from "./_components/Hero";
import Section1 from "./_components/section1";
import Section2 from "./_components/section2";
import Section3 from "./_components/section3";
import ProcessSection from "./_components/section5";

export const metadata = {
    title: "Career Consultation | Hyreso",
    description: "Unlock your true potential with expert career counseling from Hyreso. Get personalized guidance for your career journey.",
    keywords: "career consultation, career counseling, professional guidance, career advice, job coaching",
};

const CareerConsultation = () => {
    return (
        <div>
            <Hero />
            <Section1 />
            <Section2 />
            <Section3 />
            <ProcessSection />
            <div className="h-20 lg:h-32"></div>
            <Contact />
            <DownloadApp />
        </div>
    );
};

export default CareerConsultation;