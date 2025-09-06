import React from 'react';

const PricingCard = ({ price, range, isPopular }) => (
    <div className={`rounded-lg shadow-lg p-6 flex flex-col ${isPopular ? 'border-2 border-indigo-500 relative' : 'border border-gray-200'}`}>
        {isPopular && (
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
            </div>
        )}
        <div className="text-center mb-4">
            <p className="text-3xl font-bold text-gray-800">₹{price}<span className="text-lg text-gray-600">/candidate</span></p>
            <p className="text-gray-600 font-medium mt-2">{range} Candidates</p>
        </div>
        <div className="mt-2 mb-6">
            <ul className="space-y-3">
                <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Full access to all features
                </li>
                <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Detailed analytics
                </li>
                <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    24/7 support
                </li>
            </ul>
        </div>
        <button className="mt-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out transform hover:scale-105">
            Buy Now
        </button>
    </div>
);

const PricingSection = () => {
    const pricingPlans = [
        { price: 299, range: "1-5", isPopular: false },
        { price: 249, range: "6-10", isPopular: true },
        { price: 199, range: "11-20", isPopular: false },
        { price: 149, range: "20+", isPopular: false },
    ];

    return (
        <div className="py-12 ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Choose the plan that works best for your recruitment needs
                    </p>
                </div>

                <div className="mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {pricingPlans.map((plan, index) => (
                        <PricingCard
                            key={index}
                            price={plan.price}
                            range={plan.range}
                            isPopular={plan.isPopular}
                        />
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <p className="text-gray-600">
                        Need a custom plan? <a href="/contact" className="text-indigo-600 font-medium">Contact us</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PricingSection;