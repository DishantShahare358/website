import HeroSection from "./_components/hero-section";
import ValuesSection from "./_components/values-section";

export const metadata = {
    title: "About Hyreso | AI-Powered Recruitment Platform",
    description: "Hyreso transforms how job seekers and recruiters connect with AI-powered job matching and 95% match accuracy.",
    keywords: "about Hyreso, recruitment platform, AI recruitment, career matching, job search technology",
};

const AboutUs = () => {
    return (
        <>
            <main className="center flex-col max-w-screen-xl mx-auto">
                <HeroSection />
                <ValuesSection />
            </main>
        </>
    );
};

export default AboutUs;