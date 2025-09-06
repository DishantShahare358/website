const Section1 = () => {
    return (
        <div className="flex flex-col items-center justify-center px-4 lg:px-20 mt-20 lg:mt-40">
            <h2 className="text-3xl font-bold mb-10 text-center">Why Choose Our Boot Camps?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 items-center w-full text-center">
                <div className="p-6 h-fit rounded-lg shadow-[0px_2.6676645278930664px_13.338322639465332px_0px_rgba(0,0,0,0.09)]">
                    <h3 className="text-xl font-semibold mb-4">Dedicated Career Support</h3>
                    <p>Access dedicated career coaching, resources, networking events, and job referrals from over 250 employers to jumpstart your career.</p>
                </div>
                <div className="p-10 bg-gradient-to-r from-[#BBFFE1] to-[#BBF6FE] rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">Results-Driven Curriculum</h3>
                    <p>Gain in-demand skills with expert-designed programs, graduating with a portfolio and certification recognized by top employers.</p>
                </div>
                <div className="p-6 h-fit rounded-lg shadow-[0px_2.6676645278930664px_13.338322639465332px_0px_rgba(0,0,0,0.09)]">
                    <h3 className="text-xl font-semibold mb-4">Flexible Learning Experience</h3>
                    <p>Complete your certification in 12, 18, or 24 weeks with options for full-time, part-time, and self-paced classes that fit your schedule.</p>
                </div>
            </div>
        </div>
    );
}

export default Section1;