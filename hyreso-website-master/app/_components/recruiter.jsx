"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Link from "next/link";
import DownloadApp from "./section2";
import Footbar from "./footer";
import { Input } from "@/components/ui/input";
import Contact from "./contact";

const services = [
    {
        title: "01. Digital Onboarding",
        description:
            "Fast, Paperless Start for New Hires. Streamline onboarding with our efficient, paperless process, ensuring new hires are ready to go from day one.",
        image: "/rsec3_1.webp",
    },
    {
        title: "02. R1 Interview Services",
        description:
            "Simplified First-Round Interviews. Automate scheduling and conduct initial interviews effortlessly with AI-driven candidate matching for faster shortlisting.",
        image: "/rsec3_2.webp",
    },
    {
        title: "03. Complete Hiring Suite",
        description:
            "All-in-One Recruitment Solution. Handle job postings, candidate tracking, and offer management seamlessly with our integrated hiring platform.",
        image: "/rsec3_3.webp",
    },
];

const Recruiter = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };
    useEffect(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prevIndex) => (prevIndex + 1) % services.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="scroll-smooth">
            {/* Navbar */}
            <div className="p-4 lg:px-40 lg:py-6 flex gap-10 justify-between items-center">
                <Link href={'/'}>
                    <img src="/logo.svg" className="h-9 lg:h-12" alt="" />
                    {/* <h2 className="text-2xl font-semibold">Hyreso</h2> */}
                </Link>
                <div className="hidden md:flex">
                    <Link href="#home"><p className="px-4">Home</p></Link>
                    <Link href="#services"><p className="px-4">Services</p></Link>
                    <Link href="#contact"><p className="px-4">Contact us</p></Link>
                </div>
                <Link href={'https://recruiter.hyreso.com/'} target="_blank">
                    <Button className="hidden md:flex bg-gradient-to-r from-[#1FFF9A] to-[#1EE3FF] text-black font-medium h-12 px-10 rounded-full shadow-none">Register Now</Button>
                </Link>
                <Menu className="md:hidden cursor-pointer" onClick={toggleMenu} />
                {isOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={toggleMenu}>
                        <div className="absolute top-14 left-0 right-0 bg-white p-4 transition-transform transform translate-y-full animate-slide-up">
                            <Link href="#home"><p className="pb-4">Home</p></Link>
                            <Link href="#services"><p className="pb-4">Services</p></Link>
                            <Link href="#contact"><p className="pb-4">Contact us</p></Link>
                            <Link href={'https://recruiter.hyreso.com/'} target="_blank">
                                <Button className="bg-gradient-to-r from-[#1FFF9A] to-[#1EE3FF] text-black font-medium h-12 px-10 rounded-full shadow-none">Register Now</Button>
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            {/* Hero */}
            <div id="home" className="px-4  lg:px-40 mb-20 flex flex-col items-center w-full rounded-b-3xl lg:rounded-b-[200px] bg-gradient-to-r from-[#1FFF9A60] to-[#1EE3FF60]">
                <div className="text-center pt-10 pb-4 max-w-screen-md">
                    <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Hire Today, Start Tomorrow</h2>
                    <p>Simplify your hiring process with AI-powered precision. From freshers to experienced professionals, we offer a one-stop solution for all your recruitment needs.</p>
                </div>
                <img src="/rhero.webp" alt="" />
            </div>

            {/* section 1 */}
            <div className="px-4 lg:px-20">
                <div className="lg:p-16 p-6 rounded-3xl grid gap-6 lg:grid-cols-3 bg-gradient-to-b from-[#CFD7FF20] to-transparent">
                    <div className="flex gap-4">
                        <div className="bg-[#3457E315] p-4 rounded-full size-fit">
                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.1125 5.48128C10.9432 3.05023 14.3023 2.9766 15.2872 5.2604L15.3705 5.48267L16.4916 8.76113C16.7485 9.51299 17.1637 10.201 17.7091 10.7788C18.2545 11.3566 18.9175 11.8107 19.6534 12.1104L19.9548 12.2229L23.2333 13.3426C25.6643 14.1734 25.738 17.5324 23.4555 18.5173L23.2333 18.6007L19.9548 19.7217C19.2027 19.9785 18.5144 20.3936 17.9364 20.939C17.3584 21.4844 16.904 22.1475 16.6041 22.8835L16.4916 23.1835L15.3719 26.4634C14.5412 28.8944 11.1822 28.9681 10.1986 26.6857L10.1125 26.4634L8.99284 23.1849C8.73609 22.4328 8.321 21.7445 7.77556 21.1665C7.23013 20.5885 6.56705 20.1342 5.83108 19.8342L5.53102 19.7217L2.25256 18.602C-0.179884 17.7713 -0.25351 14.4123 2.03029 13.4288L2.25256 13.3426L5.53102 12.2229C6.28288 11.966 6.97091 11.5509 7.54869 11.0054C8.12646 10.46 8.58055 9.79702 8.88032 9.06119L8.99284 8.76113L10.1125 5.48128ZM12.7422 6.37869L11.6225 9.65714C11.2313 10.8036 10.5949 11.8511 9.75763 12.7265C8.92033 13.602 7.90226 14.2844 6.77433 14.7262L6.42703 14.8527L3.14858 15.9723L6.42703 17.092C7.57352 17.4832 8.62096 18.1196 9.49641 18.9569C10.3719 19.7942 11.0543 20.8123 11.4961 21.9402L11.6225 22.2875L12.7422 25.566L13.8619 22.2875C14.2531 21.141 14.8895 20.0936 15.7268 19.2181C16.5641 18.3427 17.5822 17.6603 18.7101 17.2184L19.0574 17.0934L22.3359 15.9723L19.0574 14.8527C17.9109 14.4615 16.8635 13.825 15.988 12.9877C15.1126 12.1504 14.4302 11.1324 13.9883 10.0044L13.8633 9.65714L12.7422 6.37869ZM23.8556 0.691407C24.1155 0.691406 24.3702 0.764308 24.5907 0.901827C24.8112 1.03935 24.9888 1.23597 25.1031 1.46934L25.1698 1.63188L25.656 3.05717L27.0827 3.54338C27.3431 3.63187 27.5714 3.79568 27.7387 4.01406C27.9059 4.23244 28.0046 4.49555 28.0221 4.77005C28.0397 5.04456 27.9754 5.3181 27.8373 5.556C27.6992 5.79391 27.4937 5.98547 27.2466 6.10641L27.0827 6.17309L25.6574 6.6593L25.1712 8.08599C25.0825 8.34636 24.9186 8.57456 24.7001 8.74167C24.4817 8.90878 24.2185 9.00728 23.944 9.02468C23.6695 9.04209 23.3961 8.97762 23.1582 8.83945C22.9204 8.70127 22.729 8.49561 22.6081 8.24852L22.5415 8.08599L22.0553 6.66069L20.6286 6.17448C20.3681 6.086 20.1398 5.92219 19.9726 5.70381C19.8053 5.48543 19.7067 5.22232 19.6891 4.94781C19.6715 4.67331 19.7359 4.39977 19.8739 4.16186C20.012 3.92396 20.2176 3.7324 20.4646 3.61145L20.6286 3.54477L22.0539 3.05856L22.5401 1.63188C22.6337 1.35741 22.811 1.11915 23.0469 0.950486C23.2828 0.781826 23.5656 0.691232 23.8556 0.691407Z" fill="#263E9F" />
                            </svg>
                        </div>
                        <div className="">
                            <h2 className="text-blue-900 font-semibold text-2xl mb-4">AI-Powered Candidate Suggestions</h2>
                            <p>Get AI-driven recommendations from a pool of qualified candidates that match your job description.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-[#3457E315] p-4 rounded-full size-fit">
                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.1125 5.48128C10.9432 3.05023 14.3023 2.9766 15.2872 5.2604L15.3705 5.48267L16.4916 8.76113C16.7485 9.51299 17.1637 10.201 17.7091 10.7788C18.2545 11.3566 18.9175 11.8107 19.6534 12.1104L19.9548 12.2229L23.2333 13.3426C25.6643 14.1734 25.738 17.5324 23.4555 18.5173L23.2333 18.6007L19.9548 19.7217C19.2027 19.9785 18.5144 20.3936 17.9364 20.939C17.3584 21.4844 16.904 22.1475 16.6041 22.8835L16.4916 23.1835L15.3719 26.4634C14.5412 28.8944 11.1822 28.9681 10.1986 26.6857L10.1125 26.4634L8.99284 23.1849C8.73609 22.4328 8.321 21.7445 7.77556 21.1665C7.23013 20.5885 6.56705 20.1342 5.83108 19.8342L5.53102 19.7217L2.25256 18.602C-0.179884 17.7713 -0.25351 14.4123 2.03029 13.4288L2.25256 13.3426L5.53102 12.2229C6.28288 11.966 6.97091 11.5509 7.54869 11.0054C8.12646 10.46 8.58055 9.79702 8.88032 9.06119L8.99284 8.76113L10.1125 5.48128ZM12.7422 6.37869L11.6225 9.65714C11.2313 10.8036 10.5949 11.8511 9.75763 12.7265C8.92033 13.602 7.90226 14.2844 6.77433 14.7262L6.42703 14.8527L3.14858 15.9723L6.42703 17.092C7.57352 17.4832 8.62096 18.1196 9.49641 18.9569C10.3719 19.7942 11.0543 20.8123 11.4961 21.9402L11.6225 22.2875L12.7422 25.566L13.8619 22.2875C14.2531 21.141 14.8895 20.0936 15.7268 19.2181C16.5641 18.3427 17.5822 17.6603 18.7101 17.2184L19.0574 17.0934L22.3359 15.9723L19.0574 14.8527C17.9109 14.4615 16.8635 13.825 15.988 12.9877C15.1126 12.1504 14.4302 11.1324 13.9883 10.0044L13.8633 9.65714L12.7422 6.37869ZM23.8556 0.691407C24.1155 0.691406 24.3702 0.764308 24.5907 0.901827C24.8112 1.03935 24.9888 1.23597 25.1031 1.46934L25.1698 1.63188L25.656 3.05717L27.0827 3.54338C27.3431 3.63187 27.5714 3.79568 27.7387 4.01406C27.9059 4.23244 28.0046 4.49555 28.0221 4.77005C28.0397 5.04456 27.9754 5.3181 27.8373 5.556C27.6992 5.79391 27.4937 5.98547 27.2466 6.10641L27.0827 6.17309L25.6574 6.6593L25.1712 8.08599C25.0825 8.34636 24.9186 8.57456 24.7001 8.74167C24.4817 8.90878 24.2185 9.00728 23.944 9.02468C23.6695 9.04209 23.3961 8.97762 23.1582 8.83945C22.9204 8.70127 22.729 8.49561 22.6081 8.24852L22.5415 8.08599L22.0553 6.66069L20.6286 6.17448C20.3681 6.086 20.1398 5.92219 19.9726 5.70381C19.8053 5.48543 19.7067 5.22232 19.6891 4.94781C19.6715 4.67331 19.7359 4.39977 19.8739 4.16186C20.012 3.92396 20.2176 3.7324 20.4646 3.61145L20.6286 3.54477L22.0539 3.05856L22.5401 1.63188C22.6337 1.35741 22.811 1.11915 23.0469 0.950486C23.2828 0.781826 23.5656 0.691232 23.8556 0.691407Z" fill="#263E9F" />
                            </svg>
                        </div>
                        <div className="">
                            <h2 className="text-blue-900 font-semibold text-2xl mb-4">Efficient Lead Management</h2>
                            <p>Easily manage your hiring pipeline with ATS integration, CSV exports, tracking dashboards, and instant WhatsApp notifications.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-[#3457E315] p-4 rounded-full size-fit">
                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.1125 5.48128C10.9432 3.05023 14.3023 2.9766 15.2872 5.2604L15.3705 5.48267L16.4916 8.76113C16.7485 9.51299 17.1637 10.201 17.7091 10.7788C18.2545 11.3566 18.9175 11.8107 19.6534 12.1104L19.9548 12.2229L23.2333 13.3426C25.6643 14.1734 25.738 17.5324 23.4555 18.5173L23.2333 18.6007L19.9548 19.7217C19.2027 19.9785 18.5144 20.3936 17.9364 20.939C17.3584 21.4844 16.904 22.1475 16.6041 22.8835L16.4916 23.1835L15.3719 26.4634C14.5412 28.8944 11.1822 28.9681 10.1986 26.6857L10.1125 26.4634L8.99284 23.1849C8.73609 22.4328 8.321 21.7445 7.77556 21.1665C7.23013 20.5885 6.56705 20.1342 5.83108 19.8342L5.53102 19.7217L2.25256 18.602C-0.179884 17.7713 -0.25351 14.4123 2.03029 13.4288L2.25256 13.3426L5.53102 12.2229C6.28288 11.966 6.97091 11.5509 7.54869 11.0054C8.12646 10.46 8.58055 9.79702 8.88032 9.06119L8.99284 8.76113L10.1125 5.48128ZM12.7422 6.37869L11.6225 9.65714C11.2313 10.8036 10.5949 11.8511 9.75763 12.7265C8.92033 13.602 7.90226 14.2844 6.77433 14.7262L6.42703 14.8527L3.14858 15.9723L6.42703 17.092C7.57352 17.4832 8.62096 18.1196 9.49641 18.9569C10.3719 19.7942 11.0543 20.8123 11.4961 21.9402L11.6225 22.2875L12.7422 25.566L13.8619 22.2875C14.2531 21.141 14.8895 20.0936 15.7268 19.2181C16.5641 18.3427 17.5822 17.6603 18.7101 17.2184L19.0574 17.0934L22.3359 15.9723L19.0574 14.8527C17.9109 14.4615 16.8635 13.825 15.988 12.9877C15.1126 12.1504 14.4302 11.1324 13.9883 10.0044L13.8633 9.65714L12.7422 6.37869ZM23.8556 0.691407C24.1155 0.691406 24.3702 0.764308 24.5907 0.901827C24.8112 1.03935 24.9888 1.23597 25.1031 1.46934L25.1698 1.63188L25.656 3.05717L27.0827 3.54338C27.3431 3.63187 27.5714 3.79568 27.7387 4.01406C27.9059 4.23244 28.0046 4.49555 28.0221 4.77005C28.0397 5.04456 27.9754 5.3181 27.8373 5.556C27.6992 5.79391 27.4937 5.98547 27.2466 6.10641L27.0827 6.17309L25.6574 6.6593L25.1712 8.08599C25.0825 8.34636 24.9186 8.57456 24.7001 8.74167C24.4817 8.90878 24.2185 9.00728 23.944 9.02468C23.6695 9.04209 23.3961 8.97762 23.1582 8.83945C22.9204 8.70127 22.729 8.49561 22.6081 8.24852L22.5415 8.08599L22.0553 6.66069L20.6286 6.17448C20.3681 6.086 20.1398 5.92219 19.9726 5.70381C19.8053 5.48543 19.7067 5.22232 19.6891 4.94781C19.6715 4.67331 19.7359 4.39977 19.8739 4.16186C20.012 3.92396 20.2176 3.7324 20.4646 3.61145L20.6286 3.54477L22.0539 3.05856L22.5401 1.63188C22.6337 1.35741 22.811 1.11915 23.0469 0.950486C23.2828 0.781826 23.5656 0.691232 23.8556 0.691407Z" fill="#263E9F" />
                            </svg>
                        </div>
                        <div className="">
                            <h2 className="text-blue-900 font-semibold text-2xl mb-4">Job Post Promotions</h2>
                            <p>Increase your job post's visibility with premium boosts and walk-in features, reaching more top-tier candidates.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* section 2 */}
            <div className="bg-gradient-to-l from-transparent via-[#c9f8fe] to-[#c9ffe7]
            px-4 lg:px-20 pt-20 flex flex-col lg:flex-row items-start gap-10">
                <div className="space-y-4 lg:w-2/3">
                    <h2 className="text-2xl lg:text-3xl font-semibold">Why Choose Hyreso for Hiring?</h2>
                    <p>Whether you're a startup, SME, or large enterprise, Hyreso transforms the way you discover and hire top talent.</p>
                    <p className="py-2 px-4 bg-gradient-to-r from-white to-transparent w-fit"><span className="text-lg font-semibold text-blue-900">300,000+</span> New candidates join Hyreso monthly</p>
                    <p className="py-2 px-4 bg-gradient-to-r from-white to-transparent w-fit"><span className="text-lg font-semibold text-blue-900">250+</span> Job categories to find the perfect candidate</p>
                    <p className="py-2 px-4 bg-gradient-to-r from-white to-transparent w-fit">Up to <span className="text-lg font-semibold text-blue-900">4X</span> More visibility than traditional platforms</p>
                    <p className="py-2 px-4 bg-gradient-to-r from-white to-transparent w-fit"><span className="text-lg font-semibold text-blue-900">85%</span> of businesses receive qualified candidates within 24 hours</p>
                </div>
                <div className="lg:w-1/3">
                    <img src="https://res.cloudinary.com/dautpggsu/image/upload/v1741419341/rsec2_vi0rlt.png" alt="" />
                </div>
            </div>

            {/* section 3 */}
            <div id="services" className="my-20">
                <h2 className="text-3xl font-semibold text-center">Our Services</h2>
                <div className="px-4 lg:px-20 pt-14 grid gap-10 items-center lg:grid-cols-2">
                    {/* Services List */}
                    <div className="space-y-4">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className={`p-6 rounded-xl transition-all duration-300 ${index === activeIndex
                                    ? "border shadow-lg scale-105"
                                    : "opacity-80"
                                    }`}
                            >
                                <h2 className="text-2xl font-semibold">{service.title}</h2>
                                <p className="text-muted-foreground">{service.description}</p>
                            </div>
                        ))}
                    </div>
                    {/* Image Section */}
                    <div>
                        <img
                            src={services[activeIndex].image}
                            alt="Service"
                            className="w-full h-auto transition-opacity duration-500"
                        />
                    </div>
                </div>
            </div>

            <div className="lg:h-20"></div>

            {/* Contact */}
            <Contact />

            <DownloadApp />
            <Footbar />
        </div>
    );
}

export default Recruiter;
