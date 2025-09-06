import { Button } from "@/components/ui/button";

const DownloadApp = () => {
    return (
        <div className="px-4 lg:px-20 ">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-20 lg:px-20 px-6 pt-6 lg:pt-20 rounded-3xl bg-gradient-to-r from-transparent via-[#c9f8fe] to-[#c9ffe7]">
                <div className="lg:w-[60%] text-center lg:text-left">
                    <h2 className="text-2xl lg:text-5xl font-semibold">Download Hyreso App Now!</h2>
                    <p className="lg:text-xl mt-4 font-semibold">Unlimited job applications | HRs contact you directly | Track your Applications</p>
                    {/* <Button className="h-12 px-8 rounded-full mt-4">Download App</Button> */}
                </div>
                <div className="lg:w-[40%]">
                    <img src="/section2.webp" alt="" />
                </div>
            </div>
        </div>
    );
}

export default DownloadApp;