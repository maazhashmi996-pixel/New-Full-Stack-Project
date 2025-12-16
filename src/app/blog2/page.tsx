"use client";

import Image from "next/image";
import Link from "next/link";

export default function Blog2() {
    return (
        <section className="max-w-4xl mx-auto px-4 py-14">
            {/* Blog Header */}
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Local Shops + Instant Delivery = Win-Win for Everyone
                </h1>
                <p className="text-gray-600 text-lg">
                    This Isn't Just About Speed—It's About Community
                </p>
            </div>

            {/* Image Section */}
            <div className="mb-8">
                <Image
                    src="/images/Logistic.png" // Add your own header image
                    alt="Instant Delivery"
                    width={800}
                    height={400}
                    className="rounded-2xl object-cover w-full"
                />
            </div>

            {/* Content Sections */}
            <div className="space-y-8 text-gray-700">
                <p>
                    Here's the bigger picture: Hukamexpress.com isn't competing with local shops. We're empowering them. In today's digital world, big e-commerce companies with massive warehouses have monopolized online shopping. Local retailers—the shops you've known for years—are struggling to compete online. They can't sell on massive platforms, and building their own online presence is too expensive and complicated.
                </p>

                <p>
                    Hukamexpress.com changes that. We provide local stores a platform to sell online without the burden of building their own infrastructure. This means:
                </p>

                <ul className="list-disc pl-5 space-y-2">
                    <li>✅ Local shops increase their sales - They reach customers they never could before</li>
                    <li>✅ Customers get faster service - Instant delivery from trusted neighborhood stores</li>
                    <li>✅ Jobs are created - Riders, order fulfillment staff, and customer service roles grow the local economy</li>
                    <li>✅ Communities thrive - Money stays local instead of flowing to massive corporations</li>
                    <li>✅ It's sustainable - Supporting small businesses over warehouse monopolies</li>
                </ul>

                <p>
                    It's a true win-win situation for everyone—customers, local sellers, and the community.
                </p>

                <h2 className="text-2xl font-bold mt-6">The Future of Shopping Is Here</h2>
                <p>
                    Why Instant Delivery Is the Future. The world is changing rapidly, and shopping is evolving with it. At Hukamexpress.com, we believe the future isn't about waiting—it's about instant gratification and local connection.
                </p>

                <ul className="list-disc pl-5 space-y-2">
                    <li>Speed matters - People want what they need now, not in three days</li>
                    <li>Locality matters - Supporting local businesses is increasingly important</li>
                    <li>Trust matters - People prefer buying from neighborhood shops they know</li>
                    <li>Sustainability matters - Local delivery means less carbon footprint than cross-country shipping</li>
                </ul>

                <p>
                    As buyer behavior evolves, Hukamexpress.com is leading the transformation. We deliver exactly what you order, exactly when you order it, from the local shops you already know and trust.
                </p>

                <h2 className="text-2xl font-bold mt-6">Ready to Experience the Future of Shopping?</h2>
                <p>
                    Save Your Time. Get Instant Delivery. Support Local. Whether you need urgent medicines, groceries, office supplies, fashion, electronics, or automotive essentials, Hukamexpress.com delivers in 45 minutes to 2 hours.
                </p>

                {/* Categories Section */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold">💊 Urgent Medicines & Healthcare</h3>
                    <p>
                        When health emergencies strike, every minute counts. Prescription medications, over-the-counter pain relievers, first aid, diabetic supplies, and hospital discharge medications delivered fast.
                    </p>

                    <h3 className="text-xl font-semibold">🛒 Last-Minute Groceries & Fresh Produce</h3>
                    <p>
                        Fresh vegetables, dairy products, pantry staples, meat, bakery items, beverages, snacks, and specialty diet products delivered instantly.
                    </p>

                    <h3 className="text-xl font-semibold">✏️ Emergency Office & Stationery Supplies</h3>
                    <p>
                        Printing paper, pens, folders, sticky notes, cartridges, calculators, computer accessories—all delivered quickly for urgent office needs.
                    </p>

                    <h3 className="text-xl font-semibold">👕 Clothing & Fashion Accessories</h3>
                    <p>
                        Men's, women's, and children's clothing, shoes, jewelry, handbags, and seasonal wear delivered for fashion emergencies.
                    </p>

                    <h3 className="text-xl font-semibold">📱 Electronics & Tech Gadgets</h3>
                    <p>
                        Chargers, cables, power banks, earphones, laptop accessories, gaming equipment, and more delivered instantly.
                    </p>

                    <h3 className="text-xl font-semibold">🚗 Vehicle Parts & Automotive Accessories</h3>
                    <p>
                        Car batteries, oil, air filters, windshield wipers, tools, and emergency kits delivered to keep you moving.
                    </p>

                    <h3 className="text-xl font-semibold">🍽️ Fresh Meals & Beverages</h3>
                    <p>
                        Hot meals, fast food, traditional cuisine, drinks, and snacks delivered fast for home or office.
                    </p>

                    <h3 className="text-xl font-semibold">🎂 Bakery & Desserts</h3>
                    <p>
                        Custom cakes, pastries, cookies, and traditional sweets delivered fresh for celebrations or emergencies.
                    </p>

                    <h3 className="text-xl font-semibold">📄 Documents & Parcel Delivery</h3>
                    <p>
                        Legal documents, contracts, business proposals, passports, academic certificates, banking papers, small parcels, and confidential deliveries.
                    </p>

                    <h3 className="text-xl font-semibold">🎁 Gifts & Special Occasion Items</h3>
                    <p>
                        Birthday hampers, anniversary flowers, wedding gifts, baby shower presents, corporate hampers, and customized items delivered on time.
                    </p>
                </div>

                <div className="mt-10">
                    <Link href="/Blog" className="text-blue-600 font-semibold">
                        ← Back to Blogs
                    </Link>
                </div>
            </div>
        </section>
    );
}
