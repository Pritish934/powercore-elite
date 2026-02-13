"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.classList.add("opacity-100", "translate-y-0");
        });
      },
      { threshold: 0.15 },
    );

    sectionsRef.current.forEach((el) => el && observer.observe(el));
  }, []);

  const animate = (i) => (el) => (sectionsRef.current[i] = el);

  return (
    <main className="bg-[#0b0b0b] text-white overflow-x-hidden">
      {/* ===== HERO ===== */}

      <section className="relative min-h-screen flex items-center justify-center text-center">
        {/* Background Image */}

        <Image
          src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f"
          alt="Gym"
          fill
          priority
          className="object-cover opacity-40"
        />

        {/* Gradient Overlay */}

        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/60 to-[#0b0b0b]" />

        <div className="relative px-6 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-semibold mb-6 leading-tight">
            Build Your Strongest Body Ever
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8">
            Elite coaching. Proven systems. Real transformations.
          </p>

          <a
            href="#contact"
            className="bg-yellow-400 text-black px-10 py-4 rounded-full font-semibold hover:bg-yellow-300 transition shadow-xl"
          >
            Book Free Trial
          </a>
        </div>
      </section>

      {/* ===== SOCIAL PROOF ===== */}

      <section className="py-10 bg-[#111] text-center border-y border-white/10">
        <div className="flex flex-wrap justify-center gap-10 text-gray-300 text-sm md:text-base">
          ⭐ 4.9 Rating • 1,200+ Members • 10+ Years Experience • Certified
          Trainers
        </div>
      </section>

      {/* ===== PROGRAMS (GLASS CARDS) ===== */}

      <section
        ref={animate(0)}
        className="py-28 px-6 opacity-0 translate-y-12 transition-all duration-700"
      >
        <h2 className="text-4xl text-center mb-16 font-light">Our Programs</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {["Weight Loss", "Muscle Gain", "Personal Training"].map((p) => (
            <div
              key={p}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:border-yellow-400/40 transition shadow-lg"
            >
              <h3 className="text-xl mb-4">{p}</h3>
              <p className="text-gray-400">
                Structured plans designed for maximum results.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TRANSFORMATIONS ===== */}

      <section
        ref={animate(1)}
        className="py-28 px-6 bg-[#111] opacity-0 translate-y-12 transition-all duration-700"
      >
        <h2 className="text-4xl text-center mb-16 font-light">
          Real Transformations
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            "transformation1.jpg",
            "transformation2.jpg",
            "transformation2.jpg",
          ].map((id) => (
            <Image
              key={id}
              src={`/${id}`}
              alt="Transformation"
              width={400}
              height={400}
              className="rounded-xl object-cover"
            />
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}

      <section
        ref={animate(2)}
        className="py-28 px-6 opacity-0 translate-y-12 transition-all duration-700"
      >
        <h2 className="text-4xl text-center mb-16 font-light">
          What Our Members Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Lost 12 kg in 3 months!",
            "Best investment in myself.",
            "Amazing coaching & results.",
          ].map((t, i) => (
            <div
              key={i}
              className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur"
            >
              ⭐⭐⭐⭐⭐
              <p className="mt-4 text-gray-300">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}

      <section className="py-28 px-6 text-center bg-gradient-to-r from-yellow-500/20 to-transparent">
        <h2 className="text-4xl mb-6 font-light">
          Ready to Transform Your Body?
        </h2>

        <a
          href="#contact"
          className="bg-yellow-400 text-black px-10 py-4 rounded-full font-semibold hover:bg-yellow-300 transition shadow-xl"
        >
          Start Free Trial
        </a>
      </section>

      {/* ===== CONTACT ===== */}

      <section id="contact" className="py-28 px-6 bg-[#111] text-center">
        <h2 className="text-4xl mb-6 font-light">Contact Us</h2>

        <p className="mb-8 text-gray-400">
          Call or message us to reserve your spot
        </p>

        <a
          href="https://wa.me/911234567890"
          target="_blank"
          className="bg-green-500 px-8 py-4 rounded-full inline-block font-semibold hover:bg-green-400 transition"
        >
          Chat on WhatsApp
        </a>
      </section>

      {/* STICKY MOBILE BUTTON */}

      <a
        href="#contact"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold shadow-lg md:hidden"
      >
        Book Trial
      </a>

      <footer className="py-8 text-center text-gray-500 text-sm">
        © 2026 PowerCore Fitness
      </footer>
    </main>
  );
}
