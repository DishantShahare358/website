"use client";

import { Button } from "@/components/ui/button";

export default function HeroSection() {
    return (
        <div className=" ">
            <div className="flex flex-col md:flex-row py-20">
                <div className="flex-1">
                    <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
                        Redefining Recruitment with AI
                    </h1>
                    <p className="text-muted-foreground text-lg mb-8 max-w-2xl">
                        Hyreso transforms how job seekers and recruiters connect. We convert lengthy job descriptions
                        into crisp 5-point summaries, making your job search swift and effective with 95% match accuracy.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button size="lg" className="rounded-full px-8">
                            Find Jobs
                        </Button>
                        <Button size="lg" variant="outline" className="rounded-full px-8">
                            For Recruiters
                        </Button>
                    </div>
                </div>
                <div className="flex-1 mt-8 md:mt-0">
                    <img
                        src="/abouthero.svg"
                        alt="Hyreso AI-powered recruitment platform"
                        className="flex-1"
                    />
                </div>
            </div>
        </div>
    );
}