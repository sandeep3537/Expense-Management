import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const MainPage = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const handleLogin = () => {
        navigate("/login");
    };

    const features = [
        {
            icon: "📊",
            title: "Track Expenses",
            description: "Monitor all your spending in one place with real-time updates"
        },
        {
            icon: "💡",
            title: "Smart Insights",
            description: "Get intelligent spending analytics powered by AI"
        },
        {
            icon: "🎯",
            title: "Budget Goals",
            description: "Set and achieve your financial targets effortlessly"
        },
        {
            icon: "🔔",
            title: "Smart Alerts",
            description: "Get notified when you're approaching your budget limits"
        },
        {
            icon: "📈",
            title: "Visual Reports",
            description: "Beautiful charts and graphs for better understanding"
        },
        {
            icon: "🔒",
            title: "Bank-Level Security",
            description: "Your financial data is encrypted and completely secure"
        }
    ];

    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Freelancer",
            text: "This app changed how I manage my finances. I've saved over $500 in the first month!",
            avatar: "👩‍💼"
        },
        {
            name: "Mike Chen",
            role: "Small Business Owner",
            text: "Perfect for tracking business expenses. The reports are incredibly detailed.",
            avatar: "👨‍💻"
        },
        {
            name: "Emma Davis",
            role: "Student",
            text: "Finally, an expense tracker that's simple and actually works. Love the interface!",
            avatar: "👩‍🎓"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            </div>

            {/* Header */}
            <nav className="relative z-10 backdrop-blur-sm bg-white bg-opacity-60 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <div className="text-3xl">💰</div>
                            <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                                ExpenseManager
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden text-gray-700"
                        >
                            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                                <div className="w-full h-0.5 bg-gray-700"></div>
                                <div className="w-full h-0.5 bg-gray-700"></div>
                                <div className="w-full h-0.5 bg-gray-700"></div>
                            </div>
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {isMenuOpen && (
                        <div className="md:hidden mt-4 pb-4 space-y-3">
                            <a href="#features" className="block text-gray-700 hover:text-indigo-600 font-medium">Features</a>
                            <a href="#testimonials" className="block text-gray-700 hover:text-indigo-600 font-medium">Reviews</a>
                            <a href="#pricing" className="block text-gray-700 hover:text-indigo-600 font-medium">Pricing</a>
                            <button
                                onClick={handleLogin}
                                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-2 px-6 rounded-full"
                            >
                                Sign In
                            </button>
                        </div>
                    )}
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative z-10 flex flex-col items-center justify-center px-6 py-16 md:py-24">
                <div className="max-w-6xl w-full text-center space-y-10">
                    {/* Badge */}
                    <div className="inline-flex items-center space-x-2 bg-white bg-opacity-80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md border border-purple-100">
                        <span className="text-sm font-semibold text-purple-600">🎉 Now with AI-powered insights</span>
                    </div>

                    {/* Main Heading */}
                    <div className="space-y-6">
                        <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight">
                            Master Your Money,
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-pulse">
                                Transform Your Life
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            Join thousands of users who've taken control of their finances. Track every penny, get intelligent insights, and watch your savings grow.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                        <button
                            onClick={handleLogin}
                            className="group w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-5 px-12 rounded-full shadow-2xl hover:shadow-purple-300 transform hover:scale-110 transition-all duration-300"
                        >
                            <span className="flex items-center justify-center space-x-2">
                                <span>Start Free Trial</span>
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </span>
                        </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex flex-wrap justify-center items-center gap-8 pt-8 text-sm text-gray-500">
                        <div className="flex items-center space-x-2">
                            <span className="text-green-500 text-xl">✓</span>
                            <span>No credit card required</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-green-500 text-xl">✓</span>
                            <span>Cancel anytime</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-green-500 text-xl">✓</span>
                            <span>Bank-level security</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl p-6 shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                        <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
                            50K+
                        </div>
                        <div className="text-gray-600 font-semibold">Active Users</div>
                    </div>
                    <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl p-6 shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                        <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
                            $10M+
                        </div>
                        <div className="text-gray-600 font-semibold">Tracked</div>
                    </div>
                    <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl p-6 shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                        <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
                            4.9★
                        </div>
                        <div className="text-gray-600 font-semibold">Rating</div>
                    </div>
                    <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl p-6 shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                        <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
                            99%
                        </div>
                        <div className="text-gray-600 font-semibold">Satisfaction</div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                        Everything You Need to
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                            Manage Your Finances
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Powerful features designed to make expense tracking effortless and insightful
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 border border-gray-100 cursor-pointer"
                        >
                            <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Testimonials Section */}
            <div id="testimonials" className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                        Loved by
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600"> Thousands</span>
                    </h2>
                    <p className="text-xl text-gray-600">See what our users have to say</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            <div className="flex items-center space-x-4 mb-6">
                                <div className="text-5xl">{testimonial.avatar}</div>
                                <div>
                                    <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                                    <div className="text-gray-500 text-sm">{testimonial.role}</div>
                                </div>
                            </div>
                            <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                            <p className="text-gray-600 leading-relaxed italic">"{testimonial.text}"</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Spark AS Tech Advertisement Section */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-500 border-opacity-30">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-4 py-2 rounded-full mb-4">
                            ⚡ Powered By
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Spark AS Tech
                        </h2>
                        <p className="text-xl text-purple-200 max-w-3xl mx-auto">
                            Innovating Tomorrow with Cutting-Edge Digital Solutions
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                                8+
                            </div>
                            <div className="text-purple-200 text-sm font-semibold">Years Experience</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                                150+
                            </div>
                            <div className="text-purple-200 text-sm font-semibold">Projects Delivered</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                                50+
                            </div>
                            <div className="text-purple-200 text-sm font-semibold">Countries Served</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                                100%
                            </div>
                            <div className="text-purple-200 text-sm font-semibold">Client Satisfaction</div>
                        </div>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500 border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
                            <div className="text-3xl mb-3">🌐</div>
                            <h3 className="text-black font-bold text-lg mb-2">Web Development</h3>
                            <p className="text-orange-600 text-sm">Custom websites & enterprise applications</p>
                        </div>
                        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500 border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
                            <div className="text-3xl mb-3">📱</div>
                            <h3 className="text-black font-bold text-lg mb-2">Mobile Apps</h3>
                            <p className="text-orange-500 text-sm">iOS & Android applications</p>
                        </div>
                        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500 border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
                            <div className="text-3xl mb-3">🤖</div>
                            <h3 className="text-black font-bold text-lg mb-2">AI/ML Solutions</h3>
                            <p className="text-orange-500 text-sm">Intelligent systems & analytics</p>
                        </div>
                        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500 border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
                            <div className="text-3xl mb-3">☁️</div>
                            <h3 className="text-black font-bold text-lg mb-2">Cloud Solutions</h3>
                            <p className="text-orange-500 text-sm">AWS/Azure & DevOps</p>
                        </div>
                        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-purple-500 border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
                            <div className="text-3xl mb-3">🏥</div>
                            <h3 className="text-black font-bold text-lg mb-2">Healthcare Solutions</h3>
                            <p className="text-orange-500 text-sm">HIPAA-compliant platforms</p>
                        </div>
                        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-orange-500 border-opacity-20 hover:bg-opacity-20 transition-all duration-300">
                            <div className="text-3xl mb-3">🎓</div>
                            <h3 className="text-black font-bold text-lg mb-2">EdTech Platforms</h3>
                            <p className="text-orange-500 text-sm">Learning Management Systems</p>
                        </div>
                    </div>

                    {/* Technologies */}
                    <div className="text-center mb-8">
                        <p className="text-purple-300 text-sm font-semibold mb-4">Technologies We Master</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {['React', 'Node.js', 'Python', 'PHP', 'WordPress', 'AWS', 'Docker', 'AI/ML'].map((tech) => (
                                <span key={tech} className="bg-white bg-opacity-10 backdrop-blur-sm text-black-500 px-4 py-2 rounded-full text-sm font-medium border border-purple-500 border-opacity-30">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Contact CTA */}
                    <div className="text-center">
                        <p className="text-purple-200 mb-6">Ready to transform your business with innovative solutions?</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <a
                                href="https://sparktechas.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
                            >
                                Visit Our Website
                            </a>
                            <a
                                href="tel:+918953143537"
                                className="bg-white bg-opacity-10 hover:bg-opacity-20 backdrop-blur-sm text-dark font-bold py-3 px-8 rounded-full border border-black-400 border-opacity-50 transform hover:scale-105 transition-all duration-300"
                            >
                                📞 +91 8953143537
                            </a>
                        </div>
                        <p className="text-purple-300 text-sm mt-4">
                            📧 info@sparktechas.com | 🕒 Mon-Sat: 9:00 AM - 6:00 PM
                        </p>
                        <p className="text-purple-400 text-xs mt-2">
                            📍 Vinay Khand 1, Gomti Nagar, Lucknow 226010, India
                        </p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 py-20">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 md:p-16 text-center shadow-2xl">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Ready to Transform Your Finances?
                    </h2>
                    <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                        Join 50,000+ users who are already saving more and stressing less about money
                    </p>
                    <button
                        onClick={handleLogin}
                        className="bg-white hover:bg-gray-100 text-indigo-600 font-bold py-5 px-12 rounded-full shadow-xl transform hover:scale-110 transition-all duration-300"
                    >
                        Start Your Free Trial Now
                    </button>
                    <p className="text-indigo-200 text-sm mt-6">14-day free trial • No credit card required</p>
                </div>
            </div>
        </div>
    );
};

export default MainPage;