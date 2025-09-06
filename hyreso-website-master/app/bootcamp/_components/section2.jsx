const Section2 = () => {
    return (
        <div className="px-4 lg:px-20 mt-20 flex flex-col md:flex-row items-center justify-between">
            <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white">
                <h2 className="text-4xl font-bold mb-4">Why Professionals Choose Online Education</h2>
                <ul className="list-disc list-inside space-y-2 mt-4">
                    <li><span className="text-blue-900 font-semibold">UGC recognizes online degrees</span> as equivalent to on-campus degrees.</li>
                    <li>Increase your salary potential by up to <span className="font-semibold text-blue-900">3x</span> and accelerate career growth.</li>
                    <li>Enjoy flexible learning without leaving your current job.</li>
                    <li>Earn top university degrees at <span className="font-semibold text-blue-900">70% lower costs.</span></li>
                    <li>Benefit from alumni status and dedicated placement support.</li>
                </ul>
            </div>
            <div className="flex-1 lg:px-20">
                <img src="/bootcampsec2.webp" alt="" />
            </div>
        </div>
    );
}

export default Section2;