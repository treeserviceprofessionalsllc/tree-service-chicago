export default function TreeServiceWebsite() {
  const services = [
    {
      title: 'Tree Removal',
      description:
        'Safe and efficient removal of hazardous, dead, or unwanted trees with professional cleanup included.',
    },
    {
      title: 'Tree Trimming',
      description:
        'Precision pruning and canopy shaping to improve tree health, safety, and curb appeal.',
    },
    {
      title: 'Stump Grinding',
      description:
        'Complete stump grinding and root cleanup for a clean, usable landscape.',
    },
    {
      title: 'Emergency Service',
      description:
        '24/7 emergency storm damage response for fallen trees and dangerous limbs.',
    },
  ];

  const counties = ['Cook County', 'DuPage County', 'Lake County', 'Will County'];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              Tree Service Professionals
            </h1>
            <p className="text-sm text-zinc-500">
              Licensed • Insured • Professional Tree Care
            </p>
          </div>

          <nav className="hidden gap-8 text-sm font-semibold md:flex">
            <a href="#services" className="hover:text-green-700">
              Services
            </a>
            <a href="#about" className="hover:text-green-700">
              About
            </a>
            <a href="#areas" className="hover:text-green-700">
              Service Areas
            </a>
            <a href="#contact" className="hover:text-green-700">
              Contact
            </a>
          </nav>

          <a
            href="tel:7087374900"
            className="rounded-2xl bg-green-700 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105"
          >
            Call 708-737-4900
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-zinc-950 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to bottom,rgba(34,197,94,0.08),rgba(0,0,0,0.15)),url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              Trusted Tree Experts Across Chicagoland
            </div>

            <h2 className="text-5xl font-black leading-tight md:text-7xl">
              Premium Tree Service in Chicagoland
            </h2>

            <p className="mt-6 max-w-xl text-lg text-zinc-300">
              Professional tree removal, trimming, stump grinding, and emergency tree services for residential and commercial properties.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="tel:7087374900"
                className="rounded-2xl bg-green-600 px-7 py-4 font-bold text-white shadow-2xl transition hover:scale-105"
              >
                Get Free Estimate
              </a>

              <a
                href="#services"
                className="rounded-2xl border border-white/20 bg-white/10 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white/20"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="grid gap-5 rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
            <div className="rounded-2xl bg-white/10 p-6">
              <h3 className="text-2xl font-bold">Why Homeowners Choose Us</h3>
              <ul className="mt-5 space-y-4 text-zinc-200">
                <li>✔ Fully Licensed & Insured</li>
                <li>✔ Fast Emergency Response</li>
                <li>✔ Affordable Competitive Pricing</li>
                <li>✔ Professional Cleanup Included</li>
                <li>✔ Experienced Local Crew</li>
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl bg-white/10 p-4">
                <div className="text-3xl font-black">15+</div>
                <div className="text-sm text-zinc-300">Years Experience</div>
              </div>

              <div className="rounded-2xl bg-white/10 p-4">
                <div className="text-3xl font-black">24/7</div>
                <div className="text-sm text-zinc-300">Emergency Service</div>
              </div>

              <div className="rounded-2xl bg-white/10 p-4">
                <div className="text-3xl font-black">100%</div>
                <div className="text-sm text-zinc-300">Customer Focused</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
  <div className="mx-auto max-w-6xl px-6 text-center">
    <div className="mb-4 text-yellow-500 text-xl">★★★★★</div>
    <h3 className="text-3xl font-black text-zinc-900">What Our Customers Say</h3>
    <p className="mt-2 text-zinc-600">Real reviews from homeowners across Chicagoland</p>

    <div className="mt-10 grid gap-6 md:grid-cols-3">
      <div className="rounded-2xl border bg-zinc-50 p-6 text-left">
        <p className="text-zinc-700">"Fast, professional, and affordable. They removed a huge oak tree safely."</p>
        <p className="mt-4 font-bold">— Michael R.</p>
      </div>
      <div className="rounded-2xl border bg-zinc-50 p-6 text-left">
        <p className="text-zinc-700">"Excellent cleanup and great communication. Highly recommend!"</p>
        <p className="mt-4 font-bold">— Sarah K.</p>
      </div>
      <div className="rounded-2xl border bg-zinc-50 p-6 text-left">
        <p className="text-zinc-700">"They came same day for emergency storm damage. Lifesavers."</p>
        <p className="mt-4 font-bold">— David L.</p>
      </div>
    </div>
  </div>
</section>

      <section className="bg-white py-16">
  <div className="mx-auto max-w-6xl px-6 text-center">
    <h3 className="text-4xl font-black">Why Choose Tree Service Professionals</h3>
    <p className="mt-4 text-zinc-600">Reliable, fast, and professional tree care trusted across Chicagoland</p>

    <div className="mt-10 grid gap-6 md:grid-cols-3">
      <div className="rounded-2xl border p-6">
        <div className="text-3xl">⚡</div>
        <h4 className="mt-3 font-bold">Fast Response</h4>
        <p className="text-zinc-600 mt-2">Quick scheduling and emergency service when you need it most</p>
      </div>

      <div className="rounded-2xl border p-6">
        <div className="text-3xl">🛡️</div>
        <h4 className="mt-3 font-bold">Fully Insured</h4>
        <p className="text-zinc-600 mt-2">Your property is protected with licensed professionals</p>
      </div>

      <div className="rounded-2xl border p-6">
        <div className="text-3xl">🌳</div>
        <h4 className="mt-3 font-bold">Expert Care</h4>
        <p className="text-zinc-600 mt-2">Precision tree trimming and removal with clean results</p>
      </div>
    </div>
  </div>
</section>

<section id="services" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <h3 className="text-4xl font-black md:text-5xl">
            Professional Tree Services
          </h3>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-zinc-600">
            Complete residential and commercial tree care solutions delivered with safety, precision, and professionalism.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-2xl">
                🌲
              </div>

              <h4 className="text-2xl font-bold">{service.title}</h4>

              <p className="mt-4 leading-7 text-zinc-600">
                {service.description}
              </p>

              <button className="mt-6 font-semibold text-green-700 transition group-hover:translate-x-1">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </section>

      

<section id="about" className="bg-zinc-100 py-24">
  <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center">
    <div>
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
        alt="Tree Service"
        className="rounded-[2rem] shadow-2xl"
      />
    </div>

    <div>
      <div className="mb-4 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
        Local Tree Experts
      </div>

      <h3 className="text-4xl font-black md:text-5xl">
        Reliable Tree Care Backed by Experience
      </h3>

      <p className="mt-6 text-lg leading-8 text-zinc-600">
        Tree Service Professionals provides dependable, high-quality tree services throughout Chicagoland. We combine modern equipment, experienced crews, and customer-first service to deliver clean, safe, and efficient results.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="text-xl font-bold">Residential Services</div>
          <p className="mt-2 text-zinc-600">
            Safe and affordable tree care for homes and properties.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="text-xl font-bold">Commercial Projects</div>
          <p className="mt-2 text-zinc-600">
            Professional tree management for businesses and developments.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

      <section id="areas" className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-[2rem] bg-green-700 p-10 text-white shadow-2xl md:p-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-4xl font-black">
                Proudly Serving Chicagoland
              </h3>
              <p className="mt-5 text-lg text-green-100">
                Fast response times across multiple counties with dependable service you can trust.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {counties.map((county) => (
                <div
                  key={county}
                  className="rounded-2xl bg-white/10 p-5 text-center text-lg font-semibold backdrop-blur"
                >
                  {county}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-green-700 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            Free Estimates Available
          </div>

          <h3 className="mt-6 text-5xl font-black leading-tight">
            Need Professional Tree Service?
          </h3>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
            Contact Tree Service Professionals today for fast scheduling, competitive pricing, and expert service.
          </p>

          <form className="mt-10 rounded-2xl bg-white p-6 text-left grid gap-5 shadow-xl" onSubmit={(e)=>{e.preventDefault(); const data=new FormData(e.target); window.location.href=`mailto:info@treeserviceprofessionals.com?subject=Estimate Request&body=Name:%20${data.get('name')}%0APhone:%20${data.get('phone')}%0AEmail:%20${data.get('email')}%0AService:%20${data.get('service')}%0AMessage:%20${data.get('message')}`}}>
  <div className="grid md:grid-cols-2 gap-4">
    <input required name="name" placeholder="Full Name" className="rounded-xl p-3 bg-white border border-zinc-300 text-zinc-900 placeholder-zinc-500" />
    <input required name="phone" placeholder="Phone Number" className="rounded-xl p-3 bg-white border border-zinc-300 text-zinc-900 placeholder-zinc-500" />
  </div>
  <input required type="email" name="email" placeholder="Email Address" className="rounded-xl p-3 bg-white border border-zinc-300 text-zinc-900 placeholder-zinc-500" />
  <select name="service" className="rounded-xl p-3 bg-white border border-zinc-300 text-zinc-900">
    <option>Tree Removal</option>
    <option>Tree Trimming</option>
    <option>Stump Grinding</option>
    <option>Emergency Service</option>
  </select>
  <textarea name="message" rows="4" placeholder="Describe your tree service needs (tree size, location, urgency, access details)" className="rounded-xl p-3 bg-white border border-zinc-300 text-zinc-900 placeholder-zinc-500"></textarea>
  <button type="submit" className="rounded-xl bg-green-600 py-3 font-bold text-white hover:bg-green-500">
    Request Free Estimate
  </button>
</form>

<div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="tel:7087374900"
              className="rounded-2xl bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-105"
            >
              Call 708-737-4900
            </a>

            <a
              href="mailto:info@treeserviceprofessionals.com"
              className="rounded-2xl bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-105"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      <div className="fixed bottom-4 right-4 z-50 md:hidden">
  <a href="tel:7087374900" className="rounded-full bg-green-600 px-6 py-4 font-bold text-white shadow-2xl">
    Call Now
  </a>
</div>

<footer className="border-t border-zinc-200 bg-white py-8">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center text-sm text-zinc-500 md:flex-row">
    <p>
      © 2026 Tree Service Professionals. All rights reserved.
    </p>

    <p>
      Serving Cook, DuPage, Lake & Will Counties, IL
    </p>
  </div>
</footer>
    </div>
  );
}
