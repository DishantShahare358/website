import { Newspaper, Wrench, Store } from "lucide-react";
import { Card } from "@/components/ui/card";

function ContactFeatures() {
    return (
        <div className=" p-8">
            <div className=" mx-auto">
                <div className="space-y-16">
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <h2 className="heading">
                            Get in touch with
                            <br />
                            us directly
                        </h2>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Sales Card */}
                        <Card className="bg-muted rounded-3xl border p-8 flex flex-col items-center text-center space-y-4">
                            <div className="bg-purple-500/10 p-4 rounded-full">
                                <Store className="w-8 h-8 text-purple-500" />
                            </div>
                            <h3 className="text-2xl font-semibold">Sales & Inquiries</h3>
                            <p className="subheading">
                                Have questions about our plans or templates? We are happy to
                                assist.
                            </p>
                            <a
                                href="mailto:sales@nextcn.in"
                                className=" font-medium hover:text-purple-400 transition-colors"
                            >
                                sales@nextcn.in
                            </a>
                        </Card>

                        {/* Press Card */}
                        <Card className="bg-muted rounded-3xl border p-8 flex flex-col items-center text-center space-y-4">
                            <div className="bg-blue-500/10 p-4 rounded-full">
                                <Newspaper className="w-8 h-8 text-blue-500" />
                            </div>
                            <h3 className="text-2xl font-semibold">Press & Media</h3>
                            <p className="subheading">
                                For media inquiries, partnerships, or press-related information,
                                reach out to us.
                            </p>
                            <a
                                href="mailto:press@nextcn.in"
                                className=" font-medium hover:text-blue-400 transition-colors"
                            >
                                press@nextcn.in
                            </a>
                        </Card>

                        {/* Support Card */}
                        <Card className="bg-muted rounded-3xl border p-8 flex flex-col items-center text-center space-y-4">
                            <div className="bg-yellow-500/10 p-4 rounded-full">
                                <Wrench className="w-8 h-8 text-yellow-500" />
                            </div>
                            <h3 className="text-2xl font-semibold">Help & Support</h3>
                            <p className="subheading">
                                Need assistance or technical support? Our team is ready to help.
                            </p>
                            <a
                                href="mailto:support@nextcn.in"
                                className=" font-medium hover:text-yellow-400 transition-colors"
                            >
                                support@nextcn.in
                            </a>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactFeatures;
