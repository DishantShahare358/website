const Section1 = () => {
    return (
        <div className="mt-20 px-4 lg:px-20 py-10 flex flex-col lg:flex-row gap-10 bg-[#F9FAFF]">
            <div div className="lg:w-1/3" >
                <img src="/ccsec1.webp" alt="" />
            </div>
            <div className="lg:w-2/3 lg:pr-20 text-center lg:text-start">
                <h2 className="text-3xl lg:text-4xl mt-10 font-semibold leading-tight">Why Career Counseling is Essential</h2>
                <p className="mt-2 text-muted-foreground">Navigating the complexities of today&apos;s job market can be daunting. Career counseling provides the clarity and direction needed to make informed career decisions. At Hyreso, we offer tailored advice to help you achieve your professional goals.</p>
            </div>
        </div >
    );
}

export default Section1;