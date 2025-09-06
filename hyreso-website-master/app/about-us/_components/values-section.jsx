import { Button } from "@/components/ui/button";
import { Lightbulb, Heart, Users, BarChart, Target, TrendingUp } from "lucide-react";

const values = [
    {
        icon: Lightbulb,
        title: "Innovation",
        description:
            "We harness AI technology to transform the recruitment process, creating smarter ways for job seekers and employers to connect.",
        iconColor: "text-blue-500",
        iconBg: "bg-blue-500/10",
    },
    {
        icon: Target,
        title: "Precision",
        description:
            "Our AI-driven matching delivers 95% accuracy, ensuring job seekers find relevant opportunities and employers discover ideal candidates.",
        iconColor: "text-rose-500",
        iconBg: "bg-rose-500/10",
    },
    {
        icon: Heart,
        title: "Empowerment",
        description:
            "We provide resources for career growth, freelancing opportunities, and startup guidance to help individuals reach their full potential.",
        iconColor: "text-yellow-500",
        iconBg: "bg-yellow-500/10",
    },
    {
        icon: BarChart,
        title: "Efficiency",
        description:
            "We simplify complex job descriptions into concise 5-point summaries, making job searching swift and decision-making effective.",
        iconColor: "text-green-500",
        iconBg: "bg-green-500/10",
    },
    {
        icon: Users,
        title: "Accessibility",
        description:
            "We're committed to making recruitment more accessible for everyone, breaking down barriers between talent and opportunity.",
        iconColor: "text-purple-500",
        iconBg: "bg-purple-500/10",
    },
    {
        icon: TrendingUp,
        title: "Excellence",
        description:
            "As part of Dataventics, we uphold the highest standards in business intelligence and HR technology, constantly refining our solutions.",
        iconColor: "text-blue-500",
        iconBg: "bg-blue-500/10",
    },
];

export default function ValuesSection() {
    return (
        <section className="py-20">
            <div className=" px-4">
                <div className="flex flex-col md:flex-row justify-between items-start mb-12">
                    <div>
                        <h2 className="text-4xl font-bold mb-4">Our values</h2>
                        <p className="text-muted-foreground max-w-xl">
                            At Hyreso, our values drive our mission to redefine recruitment through
                            technology and connect talent with opportunity more effectively.
                        </p>
                    </div>
                    <Button variant="outline" className="mt-4 md:mt-0 rounded-full px-6">
                        Join our team
                    </Button>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {values.map((value, index) => {
                        const Icon = value.icon;
                        return (
                            <div key={index} className="bg-muted rounded-3xl p-6">
                                <div
                                    className={`w-12 h-12 rounded-full ${value.iconBg} flex items-center justify-center mb-4`}
                                >
                                    <Icon className={`h-6 w-6 ${value.iconColor}`} />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    {value.title}
                                </h3>
                                <p className="text-muted-foreground">{value.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}