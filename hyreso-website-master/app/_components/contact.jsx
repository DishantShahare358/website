"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Loader2 } from "lucide-react";

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        inquiryType: "",
        subject: "",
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
    }; const handleSubmit = async (e) => {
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
                fullName: "",
                email: "",
                phone: "",
                inquiryType: "",
                subject: "",
                message: ""
            });
        } catch (err) {
            setError("There was a problem submitting your information. Please try again later.");
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (<div id="contact" className="px-4 lg:px-0 flex justify-center items-center relative min-h-screen">
        <img src="/conprop.png" className="hidden lg:block absolute -z-10 w-[400px] -top-20 left-32" alt="" />
        <div className="max-w-screen-lg w-full lg:flex items-stretch rounded-3xl border overflow-hidden min-h-[600px]">
            <div className="hidden lg:block flex-1">
                <img src="/contact.webp" className="h-full w-full object-cover" alt="" />
            </div>
            <div className="flex-1 py-10">
                {submitSuccess ? (
                    <div className="lg:px-20 px-4 flex flex-col items-center justify-center space-y-4 text-center">
                        <CheckCircle className="w-16 h-16 text-green-500" />
                        <h2 className="text-2xl font-semibold">Thank You!</h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Your information has been submitted successfully. We've sent a confirmation email to your address.
                        </p>
                        <Button
                            onClick={() => setSubmitSuccess(false)}
                            className="rounded-full"
                        >
                            Submit Another Request
                        </Button>
                    </div>
                ) : (<form onSubmit={handleSubmit} className="lg:px-20 space-y-4 px-4">
                    <h2 className="text-3xl font-semibold text-center">Contact Us</h2>
                    <Input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="h-10 rounded-xl"
                        required
                    />
                    <Input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="Enter your email address"
                        className="h-10 rounded-xl"
                        required
                    />
                    <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="h-10 rounded-xl"
                        required
                    />
                    <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        className="w-full h-10 rounded-xl border border-input bg-transparent px-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        required
                    >
                        <option value="">Select inquiry type</option>
                        <option value="general">General Inquiry</option>
                        <option value="support">Technical Support</option>
                        <option value="sales">Sales</option>
                        <option value="partnership">Partnership</option>
                        <option value="careers">Careers</option>
                        <option value="other">Other</option>
                    </select>
                    <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter subject"
                        className="h-10 rounded-xl"
                        required
                    />
                    <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Enter your message"
                        className="min-h-[100px] rounded-xl"
                        required
                    />

                    {error && (
                        <div className="text-red-500 text-sm text-center">{error}</div>
                    )}

                    <Button
                        type="submit"
                        className="w-full h-10 rounded-full"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Submitting...
                            </>
                        ) : "Submit"}
                    </Button>
                </form>
                )}
            </div>
        </div>
    </div>
    );
}

export default Contact;