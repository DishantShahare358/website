import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { MdEmail, MdLocationOn } from 'react-icons/md';

const Footbar = () => {
    return (
        <footer className="bg-black text-white">
            <div className="px-4 lg:px-20 py-12 lg:py-16 flex flex-col lg:flex-row gap-10 justify-between items-start">
                <div className="lg:w-[40%] lg:pl-10">
                    <img src="/logobottom.svg" className="h-20 mb-4" alt="Jobsliner Logo" />
                    <p className="text-gray-300 mt-4 mb-6 max-w-md">
                        Connecting top talent with the best opportunities. Your career journey starts here.
                    </p>
                    {/*     <div className="flex space-x-4 mt-4">
                        <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300">
                            <FaFacebook className="text-xl" />
                        </a>
                        <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300">
                            <FaTwitter className="text-xl" />
                        </a>
                        <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300">
                            <FaInstagram className="text-xl" />
                        </a>
                        <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300">
                            <FaLinkedin className="text-xl" />
                        </a>
                    </div> */}
                </div>
                <div className="lg:w-[60%]">
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-10">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xl font-bold mb-2 relative after:content-[''] after:absolute after:w-10 after:h-1 after:bg-blue-500 after:-bottom-2 after:left-0">Explore</h3>
                            <Link href="/about-us" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300">About</Link>
                            {/* <p className="">Services</p> */}
                            <Link href="/pricing" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300">Pricing</Link>
                            <Link href="/contact" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300">Contact</Link>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xl font-bold mb-2 relative after:content-[''] after:absolute after:w-10 after:h-1 after:bg-blue-500 after:-bottom-2 after:left-0">Resources</h3>
                            <a href="https://recruiter.hyreso.com/" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300">Login</a>
                            <a href="https://recruiter.hyreso.com/" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300">Sign up</a>
                            <Link href="/blog" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300">Blog</Link>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xl font-bold mb-2 relative after:content-[''] after:absolute after:w-10 after:h-1 after:bg-blue-500 after:-bottom-2 after:left-0">Get in touch</h3>
                            <div className="flex items-center gap-2">
                                <MdEmail className="text-blue-400" />
                                <a href="mailto:help@hyreso.com" className="text-gray-300 hover:text-white transition-all duration-300">help@hyreso.com</a>
                            </div>
                            <div className="flex items-start gap-2">
                                <MdLocationOn className="text-blue-400 mt-1 flex-shrink-0" />
                                <p className="text-sm text-gray-300">288, 2nd floor, New Nandanvan, Nagpur, MH - 440024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-8"></div>

            <div className="px-4 lg:px-20 py-6 flex gap-6 flex-col lg:flex-row justify-between lg:items-center">
                <p className="text-gray-400 text-sm">&copy; 2025 Hyreso. All Rights Reserved. Designed & Developed by Dataventics Software Solutions Pvt.Ltd.</p>
                <div className="flex gap-6 text-sm">
                    <Link href={'/privacy-policy'} className="text-gray-400 hover:text-white transition-all duration-300">
                        Privacy Policy
                    </Link>
                    <Link href={'/refund-policy'} className="text-gray-400 hover:text-white transition-all duration-300">
                        Refund Policy
                    </Link>
                    <Link href={'/terms-and-conditions'} className="text-gray-400 hover:text-white transition-all duration-300">
                        Terms & Conditions
                    </Link>
                </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-1"></div>
        </footer>
    );
}

export default Footbar;
