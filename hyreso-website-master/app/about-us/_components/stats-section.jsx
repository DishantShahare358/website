import { Card } from "@/components/ui/card";

const stats = [
    { number: "220+", label: "Team members" },
    { number: "300M", label: "Capital raised" },
    { number: "500K", label: "Daily active users", featured: true },
    { number: "3M", label: "Lines of code" },
    { number: "100B", label: "Tracked loads" },
];

export default function StatsSection() {
    return (
        <div className="mx-auto py-20">
            <div className="px-4 w-full">
                <div className="grid grid-cols-4 grid-rows-4 gap-4 w-[1050px]">
                    {stats.map((stat, index) => {
                        // Calculate grid positioning for each card
                        let className =
                            "bg-zinc-900 p-6 rounded-3xl flex flex-col justify-center items-center text-center";

                        if (stat.featured) {
                            className = `${className} bg-gradient-to-r from-[#1FFF9A] to-[#1EE3FF] col-start-2 col-span-2 row-start-1 row-span-4`;
                        } else {
                            switch (index) {
                                case 0: // Top left
                                    className = `${className} col-start-1 row-span-2`;
                                    break;
                                case 1: // Top right
                                    className = `${className} col-start-4 row-span-2`;
                                    break;
                                case 3: // Bottom left
                                    className = `${className} col-start-1 row-start-3 row-span-2`;
                                    break;
                                case 4: // Bottom right
                                    className = `${className} col-start-4 row-start-3 row-span-2`;
                                    break;
                            }
                        }

                        return (
                            <Card key={index} className={className}>
                                <div className="text-4xl font-bold text-white mb-2">
                                    {stat.number}
                                </div>
                                <div
                                    className={`text-sm ${stat.featured ? "text-rose-100" : "text-gray-400"
                                        }`}
                                >
                                    {stat.label}
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
