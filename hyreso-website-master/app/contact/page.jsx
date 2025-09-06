import Footbar from "../_components/footer";
import Navbar from "../_components/navbar";
import ContactForm from "./_components/ContactForm";
import ContactFeatures from "./_components/ContatctFearures";
import FAQSection from "./_components/faq-section";


const Contact = () => {
    return (
        <>
            {/* <Navbar /> */}
            <main className="center flex-col max-w-screen-xl mx-auto">
                <ContactForm />
                {/* <ContactFeatures /> */}
                {/* <FAQSection /> */}
            </main>
            {/* <Footbar /> */}
        </>
    );
};

export default Contact;
