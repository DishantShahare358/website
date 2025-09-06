"use client";

import { ChevronRight } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "Does NextCN offer a free trial?",
        answer:
            "Yes, we provide a selection of high-quality templates available for free.",
        iconColor: "bg-purple-900",
        iconTextColor: "text-purple-400",
    },
    {
        question: "Do you offer team plans?",
        answer:
            "We don’t offer team plans, but all our subscription plans include unlimited downloads of NextCN-owned premium templates, components, and UI kits.",
        iconColor: "bg-red-900",
        iconTextColor: "text-red-400",
    },
    {
        question: "What is your refund policy?",
        answer:
            "We offer a 24-hour refund policy. If you request a refund within 24 hours of purchase, you’ll receive your money back. However, if you’ve downloaded any resources within this period, the cost of those resources will be deducted from the refunded amount.  ",
        iconColor: "bg-blue-900",
        iconTextColor: "text-blue-400",
    },
    {
        question: "Do you offer discounts?",
        answer:
            "Yes, users can save money by choosing our quarterly or annual plans. Additionally, we occasionally run sales on all plans, so keep an eye out for special offers!",
        iconColor: "bg-green-900",
        iconTextColor: "text-green-400",
    },
    {
        question: "Do you have a features roadmap?",
        answer:
            "Absolutely! We maintain a public roadmap to keep you informed about upcoming features and enhancements.",
        iconColor: "bg-orange-900",
        iconTextColor: "text-orange-400",
    },
    {
        question: "Do you have open positions?",
        answer:
            "We’re always growing! Visit our careers page for the latest opportunities to join our team.",
        iconColor: "bg-purple-900",
        iconTextColor: "text-purple-400",
    },
];

export default function FAQSection() {
    return (
        <div className=" py-20">
            <div className="w-full px-4">
                <h2 className="text-5xl text-center font-bold mb-16">
                    Frequently
                    <br />
                    asked questions
                </h2>
                <div>
                    <Accordion
                        className="grid md:grid-cols-2 gap-4"
                        type="single"
                        collapsible
                    >
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="border-0"
                            >
                                <AccordionTrigger className="group hover:no-underline">
                                    <div className="bg-muted p-6 rounded-xl w-full transition-all group-data-[state=open]:bg-muted">
                                        <div className="flex items-center gap-4">
                                            <div
                                                className={`w-10 h-10 rounded-full ${faq.iconColor} flex items-center justify-center flex-shrink-0`}
                                            >
                                                <span
                                                    className={`text-xl font-semibold ${faq.iconTextColor}`}
                                                >
                                                    ?
                                                </span>
                                            </div>
                                            <span className=" text-xl font-semibold text-left">
                                                {faq.question}
                                            </span>
                                            <ChevronRight className="h-5 w-5 text-zinc-600 transition-transform group-data-[state=open]:rotate-90 ml-auto flex-shrink-0" />
                                        </div>
                                        <AccordionContent
                                            className="pt-4 pb-0 text-gray-400"
                                            style={{
                                                overflow: "hidden",
                                                transition: "height 0.3s ease, opacity 0.3s ease",
                                            }}
                                        >
                                            {faq.answer}
                                        </AccordionContent>
                                    </div>
                                </AccordionTrigger>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </div>
    );
}
