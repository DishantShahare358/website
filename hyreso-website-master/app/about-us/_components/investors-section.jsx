import { Card } from "@/components/ui/card";
import {
    Building2,
    TrendingUp,
    Building,
    LayoutGrid,
    Briefcase,
    Square,
} from "lucide-react";

const investors = [
    { name: "Agency", icon: Building2 },
    { name: "Business", icon: TrendingUp },
    { name: "Startup", icon: Building },
    { name: "Company", icon: LayoutGrid },
    { name: "Venture", icon: Briefcase },
    { name: "Studio", icon: Square },
];

export default function InvestorsSection() {
    return (
        <section className=" py-20">
            <div className=" mx-auto px-4 text-center">
                <h2 className="heading">Our investors</h2>
                <p className="subheading w-[1050px]">
                    We are backed by visionary investors who believe in empowering
                    developers and shaping the future of web development. Together, we are
                    building a platform that redefines how Next.js applications are
                    created and shared.
                </p>

                <div className="grid  md:grid-cols-3 gap-8 w-[1050px] mt-8">
                    {investors.map((investor, index) => {
                        const Icon = investor.icon;
                        return (
                            <Card
                                key={index}
                                className="bg-muted border py-16 px-6 rounded-3xl flex items-center justify-center gap-2"
                            >
                                <img
                                    src="https://cdn.prod.website-files.com/6335a9f2335aca113b3d232a/655cbe5523629e982d05f695_agency-logo-darkweb-x-webflow-template.svg"
                                    alt=""
                                />
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
