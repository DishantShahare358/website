import Footbar from "../_components/footer";
import Navbar from "../_components/navbar";
import PricingSection from "./_components/pricing-section";

const Pricing = () => {
    return (
        <>
            {/* <Navbar /> */}
            <main className="center flex-col max-w-screen-xl mx-auto">
                <PricingSection />
                {/* <FAQSection /> */}
            </main>
            {/* <Footbar /> */}
        </>
    );
};

export default Pricing;
