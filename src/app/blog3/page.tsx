"use client";

import Image from "next/image";
import Link from "next/link";

export default function Blog3() {
    return (
        <section className="max-w-5xl mx-auto px-4 py-14">
            {/* Blog Header */}
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    ⚠️ Emergency & Urgent Items + Household, Tools & More
                </h1>
                <p className="text-gray-600 text-lg">
                    From urgent needs to everyday essentials—Hukamexpress.com delivers it all.
                </p>
            </div>

            {/* Image Section */}
            <div className="mb-8">
                <Image
                    src="/images/Same.png" // Replace with your own blog image
                    alt="Emergency and Household Delivery"
                    width={900}
                    height={400}
                    className="rounded-2xl object-cover w-full"
                />
            </div>

            {/* Blog Content */}
            <div className="space-y-8 text-gray-700">
                <p>
                    Life's unexpected moments demand instant solutions. Our emergency delivery service is your lifeline in critical situations.
                </p>

                <h2 className="text-2xl font-bold">⚠️ Emergency & Urgent Items</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Emergency torch lights and batteries</li>
                    <li>Candles and matches (power outage supplies)</li>
                    <li>Water bottles and emergency hydration</li>
                    <li>Rain gear: umbrellas, raincoats, ponchos</li>
                    <li>Emergency phone credit and SIM cards</li>
                    <li>Sanitary products and hygiene essentials</li>
                    <li>Baby diapers and formula (urgent)</li>
                    <li>Pet food emergencies</li>
                    <li>Lock and key services coordination</li>
                    <li>Emergency cash delivery arrangements</li>
                    <li>Portable fans and cooling supplies</li>
                    <li>Heating supplies in winter</li>
                    <li>Emergency stationery for exams</li>
                    <li>Last-minute travel essentials</li>
                </ul>
                <p>Perfect For: Power outages, weather emergencies, forgotten essentials, urgent personal needs, crisis situations.</p>

                <h2 className="text-2xl font-bold">🧹 Household & Cleaning Supplies</h2>
                <p>Keep your home fresh and clean with essential supplies delivered whenever you run out.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Laundry detergents and fabric softeners</li>
                    <li>Dishwashing liquids and soaps</li>
                    <li>Floor cleaners and disinfectants</li>
                    <li>Toilet cleaners and air fresheners</li>
                    <li>Glass and window cleaners</li>
                    <li>Mops, brooms, and dusters</li>
                    <li>Trash bags and garbage bins</li>
                    <li>Sponges and scrubbing brushes</li>
                    <li>Paper towels and tissues</li>
                    <li>Hand wash and hand sanitizers</li>
                    <li>Kitchen towels and cloths</li>
                    <li>Insect repellents and mosquito coils</li>
                    <li>Room fresheners and deodorizers</li>
                    <li>Bleach and stain removers</li>
                    <li>Cleaning gloves and protective gear</li>
                </ul>
                <p>Perfect For: Spring cleaning, unexpected guests, household emergencies, routine restocking, hygiene maintenance.</p>

                <h2 className="text-2xl font-bold">🔧 Hardware & DIY Tools</h2>
                <p>Home repairs can't wait. Get the tools and supplies you need for quick fixes and DIY projects.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Screwdrivers (flat, Phillips, multi-bit)</li>
                    <li>Hammers and nails</li>
                    <li>Pliers, wrenches, and spanners</li>
                    <li>Measuring tapes and levels</li>
                    <li>Electrical tape and wire connectors</li>
                    <li>Duct tape and super glue</li>
                    <li>Light bulbs (LED, CFL, incandescent)</li>
                    <li>Fuses and circuit breakers</li>
                    <li>Wall hooks and picture hangers</li>
                    <li>Paint brushes and rollers</li>
                    <li>Door locks and hinges</li>
                    <li>Pipe fittings and plumbing basics</li>
                    <li>Safety equipment: goggles, gloves</li>
                    <li>Small toolkits for home use</li>
                </ul>
                <p>Perfect For: Emergency repairs, DIY projects, home maintenance, furniture assembly, quick fixes.</p>

                <h2 className="text-2xl font-bold">🐾 Pet Care & Supplies</h2>
                <p>Your furry friends deserve the best care. We deliver everything your pets need, right when they need it.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Dog and cat food (dry and wet)</li>
                    <li>Pet treats and snacks</li>
                    <li>Pet toys and chew items</li>
                    <li>Cat litter and litter boxes</li>
                    <li>Pet grooming supplies</li>
                    <li>Food and water bowls</li>
                    <li>Pet leashes, collars, and harnesses</li>
                    <li>Bird food and cage supplies</li>
                    <li>Fish food and aquarium supplies</li>
                    <li>Pet medications and supplements</li>
                    <li>Flea and tick treatments</li>
                    <li>Pet bedding and blankets</li>
                    <li>Training pads and waste bags</li>
                    <li>Pet carriers and travel supplies</li>
                </ul>
                <p>Perfect For: Running out of pet food, grooming emergencies, new pet supplies, veterinary recommendations, pet celebrations.</p>

                <h2 className="text-2xl font-bold">👶 Baby & Infant Products</h2>
                <p>Parenting never pauses. Get essential baby supplies delivered quickly to keep your little ones happy and healthy.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Diapers (all sizes and brands)</li>
                    <li>Baby formula and feeding bottles</li>
                    <li>Baby wipes and wet tissues</li>
                    <li>Baby powder and lotion</li>
                    <li>Diaper rash cream</li>
                    <li>Baby shampoo and soap</li>
                    <li>Teething toys and pacifiers</li>
                    <li>Baby clothes (onesies, rompers, sleepers)</li>
                    <li>Bibs and burp cloths</li>
                    <li>Baby blankets and swaddles</li>
                    <li>Nursing pads and breast pumps</li>
                    <li>Baby food (purees, cereals, snacks)</li>
                    <li>Baby safety items: thermometers, nail clippers</li>
                    <li>Stroller accessories</li>
                    <li>Baby books and soft toys</li>
                </ul>
                <p>Perfect For: Diaper emergencies, feeding time shortages, newborn care, nighttime essentials, growing baby needs.</p>

                <h2 className="text-2xl font-bold">💇 Beauty & Personal Care</h2>
                <p>Look and feel your best with beauty and personal care products delivered to your doorstep.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Skincare: moisturizers, cleansers, toners, serums</li>
                    <li>Haircare: shampoos, conditioners, hair oils, masks</li>
                    <li>Cosmetics: lipsticks, foundations, eyeliners, mascaras</li>
                    <li>Fragrances and perfumes</li>
                    <li>Men's grooming: shaving cream, razors, aftershave</li>
                    <li>Women's hygiene products</li>
                    <li>Nail polish and nail care supplies</li>
                    <li>Face masks and beauty treatments</li>
                    <li>Hair styling products: gels, sprays, serums</li>
                    <li>Body lotions and body wash</li>
                    <li>Sunscreen and SPF products</li>
                    <li>Makeup removers and cotton pads</li>
                    <li>Hair accessories: clips, bands, scrunchies</li>
                    <li>Electric grooming tools: trimmers, shavers</li>
                    <li>Salon-quality products</li>
                </ul>
                <p>Perfect For: Special events, date nights, beauty emergencies, self-care routines, grooming needs.</p>

                <h2 className="text-2xl font-bold">🔩 Repair & Replacement Parts</h2>
                <p>Don't let broken items disrupt your day. We source and deliver replacement parts for quick repairs.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Appliance parts: knobs, switches, filters</li>
                    <li>Plumbing fixtures: faucet parts, washers, seals</li>
                    <li>Electrical components: switches, sockets, plugs</li>
                    <li>Furniture hardware: screws, bolts, brackets</li>
                    <li>Door and window parts: handles, locks, hinges</li>
                    <li>Fan parts: capacitors, regulators, blades</li>
                    <li>Iron parts: thermostats, cords</li>
                    <li>Gas stove parts: burners, igniters, knobs</li>
                    <li>AC filters and remote controls</li>
                    <li>Water dispenser parts</li>
                    <li>Sewing machine needles and bobbins</li>
                    <li>Small motor parts</li>
                    <li>Replacement screens for doors/windows</li>
                    <li>Cabinet and drawer hardware</li>
                </ul>
                <p>Perfect For: Appliance breakdowns, furniture repairs, home maintenance, DIY fixes, emergency replacements.</p>

                <h2 className="text-2xl font-bold">🎯 Custom Errands & Special Requests</h2>
                <p>Can't find what you need in our categories? No problem. We handle unique requests and source hard-to-find items just for you.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Specialty items from specific stores</li>
                    <li>Hard-to-find products</li>
                    <li>Customized sourcing services</li>
                    <li>Multiple store pickups in one delivery</li>
                    <li>Library book returns</li>
                    <li>Gym bag or forgotten items retrieval</li>
                    <li>Event ticket pickups</li>
                    <li>Specific brand or model requests</li>
                    <li>International product sourcing</li>
                    <li>Personalized shopping assistance</li>
                    <li>Religious and cultural items</li>
                    <li>Hobby and craft supplies</li>
                    <li>Specialty food ingredients</li>
                    <li>Vintage or antique items</li>
                    <li>Collector's items and memorabilia</li>
                </ul>
                <p>Perfect For: Unique needs, specific requests, hard-to-find items, personalized shopping, anything else you can imagine.</p>

                <h2 className="text-2xl font-bold">How Our Service Works</h2>
                <p>
                    <strong>Order:</strong> Tell us what you need through our app, website, or phone<br />
                    <strong>Source:</strong> Our riders locate and purchase your items from trusted vendors<br />
                    <strong>Deliver:</strong> Fast delivery to your doorstep (typically 30-60 minutes)<br />
                    <strong>Pay:</strong> Convenient payment options including cash on delivery and digital payments
                </p>

                <h2 className="text-2xl font-bold">Service Areas & Operating Hours</h2>
                <p>
                    Currently serving all major areas of Lahore with plans to expand to more cities soon.<br />
                    Available 24/7 for emergency medicines and urgent needs. Standard deliveries: 7 AM - 11 PM daily.
                </p>

                <h2 className="text-2xl font-bold">Key Takeaways</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>✨ Instant delivery platform - 45 minutes to 2 hours, every time</li>
                    <li>🏪 Local store integration - Buy from registered neighborhood shops</li>
                    <li>🛍️ Smart shopping - Custom orders, multiple categories, one delivery</li>
                    <li>💚 Community support - Help local businesses thrive online</li>
                    <li>⚡ No waiting - Order now, receive within hours</li>
                    <li>📱 Simple process - Fill form, share address, send via WhatsApp</li>
                    <li>🔄 Instant returns - Not satisfied? Instant return guaranteed</li>
                </ul>

                <div className="mt-10">
                    <Link href="/Blog" className="text-blue-600 font-semibold">
                        ← Back to Blogs
                    </Link>
                </div>
            </div>
        </section>
    );
}
