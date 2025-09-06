const Feature1 = () => {
    return (
        <div className="px-4 lg:px-20 py-20  ">
            <div className="w-full rounded-2xl ">
                <h2 className="text-center text-3xl font-semibold">Why Hyreso Works for You</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
                    <div className="px-6 bg-[#F5F5F5] rounded-3xl flex flex-col items-center justify-between">
                        <img src="/feature-1.webp" alt="" />
                        <p className="text-2xl text-center  font-semibold py-4">Summarized Job Descriptions</p>
                    </div>
                    <div className="px-6 bg-[#0333FF10] rounded-3xl flex flex-col items-center justify-between">
                        <p className="text-2xl text-center font-semibold py-4">AI-Powered Interview Prep with
                            Aavi</p>
                        <img src="/feature-2.webp" alt="" />
                    </div>
                    <div className="px-6 bg-[#F5F5F5] rounded-3xl flex flex-col items-center justify-between">
                        <img src="/feature-3.webp" alt="" />
                        <p className="text-2xl text-center  font-semibold py-4">AI-Driven Resume Builder</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Feature1;