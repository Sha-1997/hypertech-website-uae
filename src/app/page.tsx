
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <div>
          <h1 className="text-2xl font-bold tracking-wider">
            HYPER<span className="text-orange-500">TECH</span>
          </h1>
          <p className="text-xs text-gray-400">
            Technology. Redefined.
          </p>
        </div>


        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#offer">Offers</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="#offer"
          className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-black hover:bg-orange-400"
        >
          Shop Now
        </a>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="grid min-h-[650px] items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-16"
      >
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[4px] text-orange-500">
            Limited Time Offer
          </p>

          <h2 className="text-5xl font-bold leading-tight md:text-7xl">
            Experience
            <br />
            <span className="text-orange-500">The Future.</span>
          </h2>

          <p className="mt-6 max-w-lg leading-7 text-gray-400">
            Discover the power of iPhone 17 Pro.
            Experience incredible performance, stunning
            photography and premium design.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#offer"
              className="rounded-full bg-orange-500 px-8 py-4 font-semibold text-black transition hover:bg-orange-400"
            >
              Explore Offer →
            </a>

            <a
              href="#features"
              className="rounded-full border border-gray-600 px-8 py-4 hover:border-orange-500"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Product Image */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-md">
            <Image
              src="/iphone2.png"
              alt="Apple iPhone 17 Pro smartphone"
              width={600}
              height={600}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section
        id="offer"
        className="bg-[#151515] px-6 py-20 text-center"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
          Exclusive Deal
        </p>

        <h2 className="mt-4 text-4xl font-bold">
          Special iPhone Offer
        </h2>

        <p className="mt-4 text-gray-400">
          Contact our team to discover the latest available deals.
        </p>

        <a
          href="#contact"
          className="mt-8 inline-block rounded-full bg-orange-500 px-10 py-4 font-bold text-black hover:bg-orange-400"
        >
          Get This Offer
        </a>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 md:px-16">
        <h2 className="text-center text-3xl font-bold">
          Why Choose iPhone 17 Pro?
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Powerful Performance",
              description: "Experience fast and smooth performance.",
            },
            {
              title: "Pro Camera",
              description: "Capture amazing photos and videos.",
            },
            {
              title: "Premium Design",
              description: "Enjoy an elegant and premium design.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-800 bg-[#151515] p-8 text-center"
            >
              <h3 className="text-xl font-semibold text-orange-500">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-[#151515] px-6 py-16 text-center"
      >
        <h2 className="text-3xl font-bold">
          Ready to Upgrade?
        </h2>

        <p className="mt-4 text-gray-400">
          Contact HyperTech for more information.
        </p>

        <a
          href="mailto:info@hiphonetelecom.com"
          className="mt-6 inline-block rounded-full bg-orange-500 px-8 py-3 font-semibold text-black"
        >
          Contact Us
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 HyperTech. Technology. Redefined.
      </footer>

    </main>
  );
}
