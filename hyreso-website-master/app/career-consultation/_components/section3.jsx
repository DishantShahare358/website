const Section3 = () => {
    return (
        <div className="bg-gradient-to-r from-transparent via-[#c9f8fe] to-[#c9ffe7] p-4 py-10 lg:p-20 mt-20">
            <h2 className="text-3xl lg:text-4xl text-center font-semibold leading-tight">What Makes Hyreso the Best Choice?</h2>
            <p className="text-muted-foreground text-center">Choosing the right career counselor is crucial. At Hyreso, we prioritize your success by offering:</p>
            <div className="grid lg:grid-cols-4 gap-10 mt-10 lg:px-20">
                <div className="p-6 rounded-2xl text-center bg-white border-r-[3px] border-blue-900">
                    <h2 className="text-xl font-semibold">Unbiased Guidance</h2>
                    <h2 className="mt-6 text-sm">We provide impartial advice, focusing solely on what&apos;s best for your career, without any hidden agendas.</h2>
                </div>
                <div className="p-6 rounded-2xl text-center bg-white border-r-[3px] border-blue-900">
                    <h2 className="text-xl font-semibold">Real-World
                        Expertise</h2>
                    <h2 className="mt-6 text-sm">Our counselors bring years of hands-on industry experience, giving you practical insights that go beyond textbook knowledge.</h2>
                </div>
                <div className="p-6 rounded-2xl text-center bg-white border-r-[3px] border-blue-900">
                    <h2 className="text-xl font-semibold">Comprehensive
                        Assessments</h2>
                    <h2 className="mt-6 text-sm">Using scientifically validated tools, we assess your abilities and match them with suitable career paths, ensuring over 95% accuracy.</h2>
                </div>
                <div className="p-6 rounded-2xl text-center bg-white border-r-[3px] border-blue-900">
                    <h2 className="text-xl font-semibold">Industry Connections</h2>
                    <h2 className="mt-6 text-sm">Benefit from our network of industry experts who offer real-world insights and mentorship, helping you make informed decisions.</h2>
                </div>
            </div>
        </div>
    );
}

export default Section3;