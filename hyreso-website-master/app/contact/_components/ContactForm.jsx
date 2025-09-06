"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building2, Mail, MessageSquare, Phone, User, CheckCircle } from "lucide-react";

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Failed to submit the form');
            }

            setSubmitSuccess(true);
            setFormData({
                name: "",
                email: "",
                phone: "",
                company: "",
                message: ""
            });
        } catch (err) {
            setError("There was a problem sending your message. Please try again later.");
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen py-10 px-4 sm:px-6 md:py-20">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
                    {/* Left Column */}
                    <div className="space-y-6 lg:space-y-8 w-full lg:w-[45%] order-2 lg:order-1">
                        <h1 className="text-3xl sm:text-4xl font-bold heading">Get in touch</h1>
                        <p className="text-gray-600 dark:text-gray-400 subheading">
                            Have questions about Hyreso's recruitment solutions? Reach out to our team!
                        </p>

                        {/* Email Card */}
                        <Card className="bg-muted border flex flex-col sm:flex-row gap-4 sm:gap-6 rounded-3xl p-5 sm:p-6">
                            <div className="inline-block p-3 size-fit bg-blue-500/10 rounded-lg shrink-0">
                                <Mail className="w-6 h-6 text-blue-500" />
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-xl font-semibold">Send us an email</h2>
                                <p className="text-gray-600 dark:text-gray-400 subheading">
                                    Reach out for job seeker support, recruiter inquiries, or partnership opportunities.
                                </p>
                                <p className="font-medium">
                                    <a
                                        href="mailto:support@hyreso.com"
                                        className="font-medium hover:text-blue-500 transition-colors"
                                    >
                                        support@hyreso.com
                                    </a>
                                </p>
                            </div>
                        </Card>

                        {/* Social Card */}
                        <Card className="bg-muted border rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6">
                            <div className="inline-block p-3 size-fit bg-green-500/10 rounded-lg shrink-0">
                                <MessageSquare className="w-6 h-6 text-green-500" />
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-xl font-semibold">Connect with us</h2>
                                <p className="text-gray-600 dark:text-gray-400 subheading">
                                    Follow Hyreso for the latest job opportunities, AI recruitment insights, and career tips.
                                </p>
                                <p className="font-medium">
                                    <a
                                        href="https://twitter.com/hyreso"
                                        className="font-medium hover:text-green-500 transition-colors"
                                    >
                                        @hyreso
                                    </a>
                                </p>
                            </div>
                        </Card>
                    </div>

                    {/* Right Column - Contact Form */}
                    <Card className="bg-muted border rounded-3xl w-full lg:w-[55%] p-5 sm:p-8 order-1 lg:order-2">
                        {submitSuccess ? (
                            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                                <h2 className="text-2xl font-bold mb-2">Thank you!</h2>
                                <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6">
                                    Your message has been sent successfully. Our team will get back to you shortly.
                                </p>
                                <Button
                                    variant="outline"
                                    onClick={() => setSubmitSuccess(false)}
                                    className="mt-2"
                                >
                                    Send another message
                                </Button>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* Name Input */}
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <User className="w-4 h-4 text-blue-500" />
                                            <span className="text-sm font-medium">Name</span>
                                        </div>
                                        <Input
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your full name"
                                            className="bg-background"
                                            required
                                        />
                                    </div>

                                    {/* Email Input */}
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-green-500" />
                                            <span className="text-sm font-medium">Email</span>
                                        </div>
                                        <Input
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            type="email"
                                            placeholder="your@email.com"
                                            className="bg-background"
                                            required
                                        />
                                    </div>

                                    {/* Phone Input */}
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-purple-500" />
                                            <span className="text-sm font-medium">Phone</span>
                                        </div>
                                        <Input
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            type="tel"
                                            placeholder="Your phone number"
                                            className="bg-background"
                                        />
                                    </div>

                                    {/* Company Input */}
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Building2 className="w-4 h-4 text-yellow-500" />
                                            <span className="text-sm font-medium">Company</span>
                                        </div>
                                        <Input
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            placeholder="Your company name"
                                            className="bg-background"
                                        />
                                    </div>
                                </div>

                                {/* Message Input */}
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4 text-blue-500" />
                                        <span className="text-sm font-medium">Message</span>
                                    </div>
                                    <Textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="How can we help you with recruitment or job searching?"
                                        className="bg-background min-h-[120px] sm:min-h-[160px]"
                                        required
                                    />
                                </div>

                                {error && (
                                    <div className="text-red-500 text-sm">{error}</div>
                                )}

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                </Button>
                            </form>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;