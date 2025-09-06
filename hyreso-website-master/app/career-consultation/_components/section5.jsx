import Image from "next/image"

export default function ProcessSection() {
    const processSteps = [
        {
            title: "Initial Consultation",
            description: "Share your career concerns and aspirations with our expert counselors.",
            image: "/ccsec51.webp",
            alt: "Two professionals reviewing documents together",
        },
        {
            title: "In-Depth Assessment",
            description: "Participate in tailored assessments to understand your strengths and career preferences.",
            image: "/ccsec52.webp",
            alt: "Professional in business attire discussing assessment results",
        },
        {
            title: "Personalized Counseling Session",
            description: "Receive one-on-one guidance to explore suitable career options and actionable strategies.",
            image: "/ccsec53.webp",
            alt: "Three people in a counseling session with a tablet",
        },
        {
            title: "Follow-Up Support",
            description:
                "Our commitment doesn't end with the session. We offer continuous support to help you stay on track with your career goals.",
            image: "/ccsec54.webp",
            alt: "Two people in a casual follow-up conversation",
        },
    ]

    return (
        <section className="py-16 px-4 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Our Process</h2>

            <div className="grid md:grid-cols-2 gap-8">
                {processSteps.map((step, index) => (
                    <div
                        key={index}
                        className="bg-white aspect-[4/3] flex flex-col justify-end rounded-lg overflow-hidden shadow-sm border border-gray-100 transition-all hover:shadow-md"
                        style={{
                            backgroundImage: `url(${step.image || "/placeholder.svg"})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    >

                        <div className="p-4 bg-white z-50">
                            <h3 className="lg:text-xl font-semibold mb-2">{step.title}</h3>
                            <p className="text-xs lg:text-sm text-gray-600">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

