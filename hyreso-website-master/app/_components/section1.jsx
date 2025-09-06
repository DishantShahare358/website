import { CheckCheck } from "lucide-react";

const Sections1 = () => {
    return (
        <div className="px-4 lg:px-20">
            <div className="lg:p-20 px-6 py-10 w-full rounded-3xl bg-gradient-to-r from-transparent via-[#c9f8fe] to-[#c9ffe7] flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-20">
                <div className="lg:w-[40%]">
                    <img src="/section1.webp" className="" alt="" />
                </div>
                <div className="lg:w-[60%] text-center lg:text-left">
                    <h2 className="text-2xl lg:text-4xl  font-semibold">Kickstart Your Freelance Journey With Hyreso</h2>
                    <p className="lg:text-lg mt-4">Unlimited job applications | HRs contact you directly | Track your Applications
                    </p>
                    <div className="grid gap-4 text-blue-900  grid-cols-1 md:grid-cols-2 text-start pt-5 border-t-2 border-black mt-4">
                        <div className="flex gap-4">
                            <div className="p-3 rounded-full bg-white size-fit">
                                <CheckCheck />
                            </div>
                            <p>Find endless freelance opportunities and apply instantly.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="p-3 rounded-full bg-white size-fit">
                                <CheckCheck />
                            </div>
                            <p>Connect with recruiters and get hired faster.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="p-3 rounded-full bg-white size-fit">
                                <CheckCheck />
                            </div>
                            <p>Easily manage and track your applications in one place.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="p-3 rounded-full bg-white size-fit">
                                <CheckCheck />
                            </div>
                            <p>Turn your skills into success with Hyreso!</p>
                        </div>
                    </div>
                </div>

            </div>
            <div className="lg:p-20   w-full flex  flex-col-reverse lg:flex-row-reverse justify-between items-center gap-10 lg:gap-20">
                <div className="lg:w-[40%]">
                    <img src="/section.webp" className="" alt="" />
                </div>
                <div className="lg:w-[60%] text-center lg:text-left">
                    <h2 className="text-2xl lg:text-4xl  font-semibold">Tech News in 60 Words</h2>
                    <p className="lg:text-lg mt-4">Stay updated with the latest tech trends, breakthroughs, and innovations—delivered in just 60 words. Quick, concise, and always relevant!</p>
                    <div className="flex mt-4 gap-4 justify-center lg:justify-start">
                        <a href="https://hyresoo.app.link" target="_blank" rel="noopener noreferrer">
                            <img src="/apple.webp" className="h-12 cursor-pointer" alt="Download on App Store" />
                        </a>
                        <a href="https://hyresoo.app.link" target="_blank" rel="noopener noreferrer">
                            <img src="/google.webp" className="h-12 cursor-pointer" alt="Get it on Google Play" />
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Sections1;