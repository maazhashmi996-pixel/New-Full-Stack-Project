"use client";

import Image from "next/image";
import Link from "next/link";

export default function BlogSection() {
    return (
        <section className="max-w-7xl mx-auto px-4 py-14">

            {/* HERO */}
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 grid md:grid-cols-2 gap-6 items-center shadow-lg">
                <div>
                    <h1 className="text-3xl font-bold mb-2">HukamExpress Blog</h1>
                    <p className="text-gray-600 mb-4">
                        Stay updated with the latest news, features, and stories from HukamExpress.
                    </p>
                    <Link
                        href="/blog"
                        className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full font-semibold"
                    >
                        Explore Blogs
                    </Link>
                </div>

                <div className="flex justify-center">
                    <Image
                        src="/A.png"
                        alt="delivery"
                        width={300}
                        height={200}
                        className="object-contain"
                    />
                </div>
            </div>

            {/* LATEST ARTICLES */}
            <h2 className="text-2xl font-semibold mt-12 mb-6">Latest Articles</h2>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Blog 1 */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <Image
                        src="/images/bg3.png"
                        alt="Innovating Last-Mile Delivery"
                        width={400}
                        height={250}
                        className="w-full h-48 object-cover"
                    />
                    <div className="p-5">
                        <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-semibold">
                            Logistics
                        </span>
                        <h3 className="text-lg font-bold mt-3 mb-2">Innovating Last-Mile Delivery</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Discover how HukamExpress is revolutionizing urban logistics with AI-powered routes and eco-friendly solutions.
                        </p>
                        <Link href="/blog1" className="text-blue-600 font-semibold text-sm">
                            Read More →
                        </Link>
                    </div>
                </div>

                {/* Blog 2 */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <Image
                        src="/images/Logistic.png"
                        alt="Smart Logistics"
                        width={400}
                        height={250}
                        className="w-full h-48 object-cover"
                    />
                    <div className="p-5">
                        <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-semibold">
                            Logistics
                        </span>
                        <h3 className="text-lg font-bold mt-3 mb-2">Smart Logistics</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Smarter systems for faster and reliable deliveries.
                        </p>
                        <Link href="/blog2" className="text-blue-600 font-semibold text-sm">
                            Read More →
                        </Link>
                    </div>
                </div>

                {/* Blog 3 */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
                    <Image
                        src="/images/Same.png"
                        alt="Same Day Delivery"
                        width={400}
                        height={250}
                        className="w-full h-48 object-cover"
                    />
                    <div className="p-5">
                        <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-semibold">
                            Logistics
                        </span>
                        <h3 className="text-lg font-bold mt-3 mb-2">Same Day Delivery</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            How we ensure fast same-day deliveries across cities.
                        </p>
                        <Link href="/blog3" className="text-blue-600 font-semibold text-sm">
                            Read More →
                        </Link>
                    </div>
                </div>
            </div>

            {/* NEWSLETTER SECTION */}
            <div className="mt-16 bg-blue-600 rounded-2xl p-8 grid md:grid-cols-3 gap-6 items-center text-white">
                <div className="bg-white text-gray-800 rounded-xl p-6 shadow">
                    <h3 className="font-bold text-lg mb-2">HukamExpress</h3>
                    <p className="text-sm text-gray-600">
                        Get logistics insights, delivery tips, and company updates directly in your inbox.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold mb-2">Subscribe to our Newsletter!</h2>
                    <p className="text-sm text-blue-100">Get latest updates delivered in inbox.</p>

                    <div className="flex mt-4">
                        <input
                            type="email"
                            placeholder="Email"
                            className="flex-1 px-4 py-2 rounded-l-full text-gray-800 outline-none"
                        />
                        <button className="bg-orange-400 px-6 py-2 rounded-r-full font-semibold">
                            Subscribe
                        </button>
                    </div>
                </div>

                <div className="text-sm">
                    <h4 className="font-semibold mb-2">Quick Links</h4>
                    <ul className="space-y-1 text-blue-100">
                        <li>Company</li>
                        <li>Features</li>
                        <li>Contact</li>
                    </ul>
                    <p className="mt-4 text-xs text-blue-200">© 2024 HukamExpress</p>
                </div>
            </div>
        </section>
    );
}
