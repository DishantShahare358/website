const Hero = () => {
    return (
        <div className="px-4 lg:px-20">
            <div className="lg:p-20 rounded-3xl py-10"
                style={{
                    backgroundImage: "url('/ccbg.webp')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >
                <div className="h-full px-10 text-center lg:text-start lg:w-2/3">
                    <h2 className="text-2xl lg:text-[40px] mt-10 font-semibold leading-tight">Empower Your Career with Expert Guidance</h2>
                    <p className="lg:text-lg mt-2">Unlock Your True Potential with Expert Career Counseling</p>
                </div>
            </div>
        </div>
    );
}

export default Hero;