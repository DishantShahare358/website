"use client";
import { useState } from "react";
import Recruiter from "./_components/recruiter";

export function Providers({ children }) {
    const [isCandidate, setIsCandidate] = useState(true);

    const toggleRole = () => {
        setIsCandidate(!isCandidate);
    };

    return (
        <div>
            <div className="h-14 bg-black w-full center text-white">
                <div className="h-8 bg-white/10 rounded-full flex cursor-pointer">
                    <p
                        className={`px-6 lg:px-16 overflow-hidden rounded-full center ${isCandidate ? "bg-white text-black" : ""
                            }`}
                        onClick={toggleRole}
                    >
                        Candidate
                    </p>
                    <p
                        className={`px-6 lg:px-16 overflow-hidden rounded-full center ${!isCandidate ? "bg-white text-black" : ""
                            }`}
                        onClick={toggleRole}
                    >
                        Recruiter
                    </p>
                </div>
            </div>
            <div>
                {isCandidate ? (
                    <div>
                        {children}
                    </div>
                ) : (
                    <Recruiter />
                )}
            </div>
        </div>
    );
}