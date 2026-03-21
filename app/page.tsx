"use client";

import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"everyday laundry" | "blankets" | "ironing">("everyday laundry");
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold tracking-tight">
            The<span className="text-accent">Wash</span>Hub
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-foreground/70 sm:flex">
            <a href="#services" className="transition hover:text-foreground">
              Services
            </a>
            <a href="#how-it-works" className="transition hover:text-foreground">
              How It Works
            </a>
            <a href="#contact" className="transition hover:text-foreground">
              Contact
            </a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-accent-dark"
          >
            Book Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-cover bg-center pt-40 pb-28 lg:pt-52 lg:pb-40"
        style={{ backgroundImage: "url('/images/banner.png')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="animate-fade-in-up mb-6 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white">
              Orange Farm&apos;s #1 Laundry Service
            </div>
            <h1 className="animate-fade-in-up animate-delay-100 text-4xl font-bold leading-tight text-white tracking-tight sm:text-5xl lg:text-6xl">
              Fresh, Clean Laundry.{" "}
              <span className="text-accent">Delivered.</span>
            </h1>
            <p className="animate-fade-in-up animate-delay-200 mt-6 text-lg leading-relaxed text-white sm:text-xl">
              Professional laundry services with pick-up and drop-off right to
              your door. Affordable prices, impeccable quality.
            </p>
            <div className="animate-fade-in-up animate-delay-300 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#services"
                className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-base font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-dark hover:shadow-accent/40"
              >
                View Pricing
              </a>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center rounded-full border border-gray-200 bg-white px-8 text-base font-semibold text-foreground transition hover:border-accent hover:text-accent"
              >
                How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-gray-100 bg-surface py-8">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 px-6 text-center sm:grid-cols-4">
          {[
            { value: "500+", label: "Happy Customers" },
            { value: "24hr", label: "Turnaround" },
            { value: "R50", label: "Pick-up & Drop-off" },
            { value: "Free", label: "Ironing (Large Busket)" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-bold text-accent">{stat.value}</div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services & Pricing */}
      <section id="services" className="relative overflow-hidden py-20 lg:py-28">
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-lg text-muted">
              Choose the service that fits your needs. No hidden fees.
            </p>
          </div>

          {/* Tabs */}
          <div className="mt-10 flex justify-center">
            <div className="inline-flex rounded-full border border-gray-200 bg-white p-1">
              {(["everyday laundry", "blankets", "ironing"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold capitalize transition ${
                    activeTab === tab
                      ? "bg-accent text-white shadow-sm"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Everyday Laundry Tab */}
          {activeTab === "everyday laundry" && (
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-accent hover:shadow-xl hover:shadow-accent/5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  🧺
                </div>
                <h3 className="text-xl font-bold">Small Basket</h3>
                <p className="mt-2 text-sm text-muted">
                  Perfect for singles or a quick refresh
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R100</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Wash & fold
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Fresh detergent included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full border border-gray-200 py-3 text-center text-sm font-semibold transition hover:border-accent hover:bg-accent hover:text-white"
                >
                  Get Started
                </a>
              </div>

              <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-accent hover:shadow-xl hover:shadow-accent/5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  🧺
                </div>
                <h3 className="text-xl font-bold">Medium Basket</h3>
                <p className="mt-2 text-sm text-muted">
                  Great for couples or weekly loads
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R200</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Wash & fold
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Fresh detergent included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full border border-gray-200 py-3 text-center text-sm font-semibold transition hover:border-accent hover:bg-accent hover:text-white"
                >
                  Get Started
                </a>
              </div>

              <div className="group relative rounded-2xl border-2 border-accent bg-white p-8 shadow-xl shadow-accent/10 sm:col-span-2 lg:col-span-1">
                <div className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
                  BEST VALUE
                </div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  🧺
                </div>
                <h3 className="text-xl font-bold">Large Basket</h3>
                <p className="mt-2 text-sm text-muted">
                  Ideal for families or big loads
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R300</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Wash & fold
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Fresh detergent included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                  <li className="flex items-center gap-2 font-semibold text-accent">
                    <CheckIcon />
                    Free ironing included
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full bg-accent py-3 text-center text-sm font-semibold text-white transition hover:bg-accent-dark"
                >
                  Get Started
                </a>
              </div>
            </div>
          )}

          {/* Blankets Tab */}
          {activeTab === "blankets" && (
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-accent hover:shadow-xl hover:shadow-accent/5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  🛏️
                </div>
                <h3 className="text-xl font-bold">1-Ply Blanket</h3>
                <p className="mt-2 text-sm text-muted">
                  Light blankets and throws
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R60</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Deep wash
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Fresh detergent included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full border border-gray-200 py-3 text-center text-sm font-semibold transition hover:border-accent hover:bg-accent hover:text-white"
                >
                  Get Started
                </a>
              </div>

              <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-accent hover:shadow-xl hover:shadow-accent/5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  🛏️
                </div>
                <h3 className="text-xl font-bold">2-Ply Blanket</h3>
                <p className="mt-2 text-sm text-muted">
                  Standard double-layer blankets
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R120</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Deep wash
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Fresh detergent included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full border border-gray-200 py-3 text-center text-sm font-semibold transition hover:border-accent hover:bg-accent hover:text-white"
                >
                  Get Started
                </a>
              </div>

              <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-accent hover:shadow-xl hover:shadow-accent/5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  🛏️
                </div>
                <h3 className="text-xl font-bold">3-Ply Blanket</h3>
                <p className="mt-2 text-sm text-muted">
                  Heavy-duty triple-layer blankets
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R180</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Deep wash
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Fresh detergent included
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full bg-accent py-3 text-center text-sm font-semibold text-white transition hover:bg-accent-dark"
                >
                  Get Started
                </a>
              </div>
            </div>
          )}

          {/* Ironing Tab */}
          {activeTab === "ironing" && (
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-accent hover:shadow-xl hover:shadow-accent/5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  👔
                </div>
                <h3 className="text-xl font-bold">Small Basket</h3>
                <p className="mt-2 text-sm text-muted">
                  A few items that need pressing
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R100</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Professional ironing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Neatly folded
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full border border-gray-200 py-3 text-center text-sm font-semibold transition hover:border-accent hover:bg-accent hover:text-white"
                >
                  Get Started
                </a>
              </div>

              <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-accent hover:shadow-xl hover:shadow-accent/5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  👔
                </div>
                <h3 className="text-xl font-bold">Medium Basket</h3>
                <p className="mt-2 text-sm text-muted">
                  A standard load of ironing
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R170</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Professional ironing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Neatly folded
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full border border-gray-200 py-3 text-center text-sm font-semibold transition hover:border-accent hover:bg-accent hover:text-white"
                >
                  Get Started
                </a>
              </div>

              <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-accent hover:shadow-xl hover:shadow-accent/5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-2xl">
                  👔
                </div>
                <h3 className="text-xl font-bold">Large Basket</h3>
                <p className="mt-2 text-sm text-muted">
                  Full family ironing load
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">R270</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Professional ironing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    Neatly folded
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon />
                    24-hour turnaround
                  </li>
                </ul>
                <a
                  href="#contact"
                  className="mt-8 block w-full rounded-full bg-accent py-3 text-center text-sm font-semibold text-white transition hover:bg-accent-dark"
                >
                  Get Started
                </a>
              </div>
            </div>
          )}

          {/* Pick-up & Drop-off Banner */}
          <div
            className="relative mt-12 overflow-hidden rounded-2xl p-8 text-center text-white sm:p-10 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/call-to-action-1.png')" }}
          >
            <img
              src="/images/bubbles.png"
              alt="bubbles"
              className="pointer-events-none absolute bottom-0 left-0 z-10 w-30 sm:w-48 opacity-50 lg:w-54"
            />
            <div className="absolute inset-0 bg-linear-to-r from-accent/50 to-accent-dark/70" />
            <div className="relative text-2xl font-bold">
              Pick-up & Drop-off Service
            </div>
            <p className="relative mt-2 text-lg opacity-90">
              We come to you for just{" "}
              <span className="font-bold underline decoration-2 underline-offset-4">
                R50
              </span>
            </p>
            <p className="relative mt-1 text-sm opacity-75">
              Convenient, fast, and reliable — right to your doorstep
            </p>
            <a
              href="#contact"
              className="relative mt-6 inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-accent transition hover:bg-gray-100"
            >
              Schedule a Pick-up
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-muted">
              Getting fresh, clean laundry has never been easier
            </p>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                icon: "📞",
                title: "Contact Us",
                desc: "Call or text Sanele or Ntombi to place your order",
              },
              {
                step: "02",
                icon: "📦",
                title: "We Pick Up",
                desc: "We collect your laundry from your doorstep for R50",
              },
              {
                step: "03",
                icon: "✨",
                title: "We Wash",
                desc: "Your clothes are professionally washed and cared for",
              },
              {
                step: "04",
                icon: "🚗",
                title: "We Deliver",
                desc: "Fresh, clean laundry returned to you within 24 hours",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-light text-3xl">
                  {item.icon}
                </div>
                <div className="mt-4 text-xs font-bold tracking-widest text-accent">
                  STEP {item.step}
                </div>
                <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why Choose The WashHub?
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "💎",
                title: "Quality Guaranteed",
                desc: "We treat every garment with care, using premium detergents and professional techniques.",
              },
              {
                icon: "⏱️",
                title: "Fast Turnaround",
                desc: "Get your laundry back within 24 hours. We value your time as much as you do.",
              },
              {
                icon: "💰",
                title: "Affordable Prices",
                desc: "Transparent pricing with no surprises. Free ironing included with large baskets.",
              },
              {
                icon: "🚚",
                title: "Door-to-Door Service",
                desc: "We pick up and deliver right to your doorstep for just R50.",
              },
              {
                icon: "🌿",
                title: "Eco-Friendly",
                desc: "We use environmentally conscious products that are gentle on your clothes and the planet.",
              },
              {
                icon: "🤝",
                title: "Trusted & Reliable",
                desc: "Serving the Orange Farm community with dedication and care.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 transition hover:border-accent/30 hover:shadow-lg"
              >
                <div className="text-3xl">{item.icon}</div>
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative overflow-hidden bg-cover bg-center py-20 text-center text-white lg:py-28"
        style={{ backgroundImage: "url('/images/call-to-action.png')" }}
      >
        <img
          src="/images/bubbles-1.png"
          alt="bubbles"
          className="pointer-events-none absolute top-0 right-0 z-10 w-48 sm:w-64 lg:w-80 opacity-50"
        />
        <div className="absolute inset-0 bg-linear-to-br from-accent/50 via-accent-dark/85 to-sky-900/60" />
        <div className="relative mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready for Fresh, Clean Laundry?
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Contact us today and experience the convenience of The WashHub.
            We&apos;ll take care of the dirty work!
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:0744090536"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-base font-semibold text-accent transition hover:bg-gray-100"
            >
              📞 Call Sanele
            </a>
            <a
              href="tel:0651501751"
              className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-white/30 px-8 text-base font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              📞 Call Ntombi
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Get In Touch
            </h2>
            <p className="mt-4 text-lg text-muted">
              Reach out to us anytime — we&apos;re here to help
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Sanele */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center transition hover:shadow-lg">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-2xl">
                👤
              </div>
              <h3 className="mt-4 text-lg font-bold">Sanele</h3>
              <a
                href="tel:0744090536"
                className="mt-2 block text-accent hover:underline"
              >
                074 409 0536
              </a>
            </div>

            {/* Address */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center transition hover:shadow-lg sm:col-span-2 lg:col-span-1">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-2xl">
                📍
              </div>
              <h3 className="mt-4 text-lg font-bold">Visit Us</h3>
              <p className="mt-2 text-muted">
                15405 Extension 8b,
                <br />
                Orange Farm
              </p>
            </div>

            {/* Ntombi */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center transition hover:shadow-lg">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-2xl">
                👤
              </div>
              <h3 className="mt-4 text-lg font-bold">Ntombi</h3>
              <a
                href="tel:0651501751"
                className="mt-2 block text-accent hover:underline"
              >
                065 150 1751
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted">
              &copy; {new Date().getFullYear()} The WashHub. All rights
              reserved.
            </p>
            <p className="text-sm text-muted">
              Developed by {" "}
              <a href="https://tokolohomohale.netlify.app/" target="_blank" rel="noopener noreferrer" className="transition hover:text-accent underline">
                Mohale Designs
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-accent"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
