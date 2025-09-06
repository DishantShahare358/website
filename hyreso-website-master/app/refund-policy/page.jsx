import React from 'react';
import Navbar from '../_components/navbar';
import Footbar from '../_components/footer';

const RefundPolicy = () => {
    return (
        <div>
            <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg">
                <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">Refund Policy</h1>

                <div className="mb-6">
                    <p className="mb-4">
                        At Hyreso, we strive to provide the best possible services to our customers.
                        We understand that there may be instances where you might need to request a refund.
                        Please review our refund policy outlined below:
                    </p>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-blue-700">1. General Refund Policy</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <span className="font-medium">Eligibility:</span> Refunds are only applicable for specific products and
                            services as outlined during the purchase process.
                        </li>
                        <li>
                            <span className="font-medium">Request Period:</span> All refund requests must be submitted within 14 days
                            of the original purchase date.
                        </li>
                        <li>
                            <span className="font-medium">Refund Process:</span> To request a refund, please contact our support team
                            at <a href="mailto:info@dataventics.com" className="text-blue-600 hover:underline">info@dataventics.com</a> with
                            your order details and reason for the refund. Our team will review your request and respond within 2-3 business days.
                        </li>
                    </ul>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-blue-700">2. Non-Refundable Items</h2>
                    <p className="mb-2">The following items and services are non-refundable:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Services that have been fully delivered or completed as specified.</li>
                        <li>Custom solutions or software developed according to client specifications.</li>
                        <li>Subscription fees after the initial 14-day period has elapsed.</li>
                        <li>Services where the terms of sale explicitly state they are non-refundable.</li>
                        <li>Purchase of digital products that have been downloaded or accessed.</li>
                    </ul>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-blue-700">3. Partial Refunds</h2>
                    <p>
                        In some cases, we may issue partial refunds for services that were canceled before completion.
                        The refund amount will depend on the extent of work already completed at the time of cancellation
                        and will be determined at our discretion.
                    </p>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-blue-700">4. Refund Method</h2>
                    <p>
                        All approved refunds will be processed back to the original payment method used for the purchase.
                        Please allow 7-10 business days for the refund to appear in your account after approval.
                        For payments made through third-party payment processors, additional processing time may be required.
                    </p>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-blue-700">5. Exceptional Circumstances</h2>
                    <p>
                        We may consider refunds outside of our standard policy in exceptional circumstances.
                        These cases will be reviewed individually, and decisions will be made at the sole discretion of Hyreso management.
                        Documentation or evidence may be required to support such requests.
                    </p>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-blue-700">6. Service Guarantees</h2>
                    <p>
                        If we have offered a specific guarantee for a service and failed to meet the terms of that guarantee,
                        you may be eligible for a refund as specified in the guarantee terms. Please reference the specific
                        guarantee when making your refund request.
                    </p>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-blue-700">7. Changes to Refund Policy</h2>
                    <p>
                        We reserve the right to modify this refund policy at any time without prior notice.
                        Any changes will be effective immediately upon posting on our website.
                        The policy that was in effect at the time of your purchase will apply to your refund request.
                    </p>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3 text-blue-700">8. Contact Information</h2>
                    <p>
                        If you have any questions about our refund policy or need assistance with a refund request,
                        please contact our customer support team at:
                    </p>
                    <p className="mt-2">
                        <strong>Email:</strong> <a href="mailto:info@dataventics.com" className="text-blue-600 hover:underline">info@dataventics.com</a>
                    </p>
                    <p className="mt-1">
                        <strong>Response Time:</strong> We aim to respond to all inquiries within 1-2 business days.
                    </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-600">
                    <p>Last Updated: March 8, 2025</p>
                </div>
            </div>
        </div>
    );
};

export default RefundPolicy;