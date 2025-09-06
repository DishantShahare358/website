const Section3 = () => {
    return (
        <div>
            <div className="px-4 lg:px-20 mt-20 py-10"
                style={{ backgroundImage: "url('/bootcampsec3bg.webp')", backgroundSize: "cover", backgroundPosition: "center" }}>
                <h2 className="text-3xl font-bold mb-10 text-center">Why Choose Our Boot Camps?</h2>
                <div className="lg:px-20 flex gap-6 flex-wrap items-center justify-center">
                    <p className="px-4 py-2 rounded-lg bg-white">Data Analytics</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Cybersecurity</p>
                    <p className="px-4 py-2 rounrded-lg bg-white">Digital Marketing</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Cloud Computing</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Machine Learning</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Artificial Intelligence</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Mobile App Development</p>
                    <p className="px-4 py-2 rounded-lg bg-white">UX/UI Design</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Business Intelligence</p>
                    <p className="px-4 py-2 rounded-lg bg-white">DevOps</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Blockchain Development</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Software Engineering</p>
                    <p className="px-4 py-2 rounded-lg bg-white">Python Programming</p>
                    <p className="px-4 py-2 rounded-lg bg-white">IT Project Management</p>
                </div>
            </div>
            <p className="max-w-screen-lg px-4 text-center text-lg text-blue-900 mx-auto py-6">No prior experience required for most courses.Our boot camps are designed to provide foundational to advanced skills, tailored to meet the needs of beginners and seasoned professionals alike.</p>
        </div>
    );
}

export default Section3;