import DownloadApp from "../_components/section2";
import Hero from "./_components/hero";
import Section1 from "./_components/section1";
import Section2 from "./_components/section2";
import Section3 from "./_components/section3";

export const metadata = {
    title: "Hyreso Bootcamps | Accelerate Your Career Growth",
    description: "Launch, advance, or switch careers with hands-on learning and real-world projects. Gain industry-ready skills with expert guidance.",
    keywords: "bootcamp, career training, skills development, professional development, career advancement",
};

const BootcampPage = () => {
    return (
        <div>
            <Hero />
            <Section1 />
            <Section2 />
            <Section3 />
            <DownloadApp />
        </div>
    );
};

export default BootcampPage;