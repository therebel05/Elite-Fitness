"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star, Dumbbell, HeartPulse } from "lucide-react";

export default function MGWinnerFitnessLandingPage() {
  const programs = [
    {
      title: "Strength Training",
      desc: "Build muscle, increase endurance, and train with expert guidance.",
    },
    {
      title: "CrossFit",
      desc: "High-intensity functional workouts designed for performance.",
    },
    {
      title: "Zumba",
      desc: "Fun, energetic dance workouts to keep you active and motivated.",
    },
    {
      title: "Personal Training",
      desc: "Customized coaching plans tailored to your fitness goals.",
    },
    {
      title: "Weight Loss",
      desc: "Structured programs focused on fat loss and healthy transformation.",
    },
    {
      title: "Yoga & Mobility",
      desc: "Improve flexibility, posture, recovery, and overall wellness.",
    },
  ];

  const testimonials = [
    {
      name: "Rahul S.",
      text: "The trainers are incredibly supportive and the gym atmosphere keeps me motivated every day.",
    },
    {
      name: "Ananya P.",
      text: "Amazing equipment, clean environment, and one of the best fitness communities in Bhubaneswar.",
    },
    {
      name: "Vikram K.",
      text: "I lost over 12kg in 4 months with their transformation program and personal coaching.",
    },
  ];

  const plans = [
    {
      name: "Monthly",
      price: "₹2,499",
      features: ["Gym Access", "Cardio Zone", "Group Sessions"],
    },
    {
      name: "Quarterly",
      price: "₹5,999",
      features: ["All Monthly Benefits", "Diet Guidance", "Priority Support"],
      popular: true,
    },
    {
      name: "Yearly",
      price: "₹19,999",
      features: [
        "Unlimited Access",
        "Transformation Tracking",
        "Personal Consultation",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-lime-400 selection:text-black">
      {/* Navbar */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black tracking-wide text-lime-400">
              ELITE FITNESS
            </h1>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#programs" className="hover:text-lime-400 transition">
              Programs
            </a>
            <a
              href="#transformations"
              className="hover:text-lime-400 transition"
            >
              Transformations
            </a>
            <a href="#plans" className="hover:text-lime-400 transition">
              Membership
            </a>
            <a href="#contact" className="hover:text-lime-400 transition">
              Contact
            </a>
          </nav>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="bg-lime-400 text-black px-5 py-2 rounded-xl font-semibold shadow-[0_0_35px_rgba(132,204,22,0.45)] hover:shadow-[0_0_45px_rgba(132,204,22,0.75)] transition-all"
          >
            Join Now
          </motion.button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(132,204,22,0.25),transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.08),transparent_30%)]" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10 pt-32">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-lime-400/40 bg-lime-400/10 text-lime-300 text-sm mb-6">
              ELITE FITNESS EXPERIENCE
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">
              TRANSFORM
              <br />
              YOUR BODY
            </h2>

            <p className="text-lg text-gray-300 leading-relaxed max-w-xl mb-8">
              Experience elite fitness training with certified coaches, premium
              equipment, group sessions, and transformation-focused programs.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-lime-400 text-black px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:gap-4 transition-all shadow-[0_0_45px_rgba(132,204,22,0.45)]"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="border border-white/20 px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition"
              >
                View Programs
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <h3 className="text-3xl font-black text-lime-400">500+</h3>
                <p className="text-gray-400 text-sm">Positive Reviews</p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-lime-400">10K+</h3>
                <p className="text-gray-400 text-sm">Fitness Sessions</p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-lime-400">100%</h3>
                <p className="text-gray-400 text-sm">Transformation Focus</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-lime-400/20 blur-3xl rounded-full" />

            <div className="relative rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop"
                  alt="Gym Training"
                  className="w-full h-[420px] sm:h-[520px] lg:h-[650px] object-cover rounded-[1.5rem]"
                  width={1200}
                  height={1000}
                  priority
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="py-28 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-lime-400 font-semibold mb-4">OUR PROGRAMS</p>
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              TRAIN WITH PURPOSE
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Whether your goal is fat loss, strength, endurance, or overall
              fitness, our programs are designed to deliver real results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div
                key={program.title}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 hover:border-lime-400/50 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-lime-400/10 border border-lime-400/20 mb-6 flex items-center justify-center text-lime-400">
                  <Dumbbell className="w-7 h-7" />
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-lime-400 transition">
                  {program.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">{program.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section
        id="transformations"
        className="py-28 px-6 bg-gradient-to-b from-black to-zinc-950"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-lime-400 font-semibold mb-4">
              REAL TRANSFORMATIONS
            </p>

            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              RESULTS THAT SPEAK
              <br />
              FOR THEMSELVES
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Join a community focused on discipline, consistency, and visible
              transformation with expert trainers guiding every step.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-lime-400" />
                <p className="text-gray-300">Personalized training plans</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-lime-400" />
                <p className="text-gray-300">Diet & transformation support</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-lime-400" />
                <p className="text-gray-300">Supportive fitness environment</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl h-[250px] object-cover"
              alt="Fitness"
            />

            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl h-[250px] object-cover mt-16"
              alt="Workout"
            />

            <img
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl h-[250px] object-cover -mt-10"
              alt="Training"
            />

            <img
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl h-[250px] object-cover"
              alt="Gym"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-lime-400 font-semibold mb-4">TESTIMONIALS</p>
            <h2 className="text-4xl md:text-5xl font-black">
              WHAT MEMBERS SAY
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <div className="flex items-center gap-1 text-lime-400 mb-6">
                  <Star className="w-5 h-5 fill-lime-400" />
                  <Star className="w-5 h-5 fill-lime-400" />
                  <Star className="w-5 h-5 fill-lime-400" />
                  <Star className="w-5 h-5 fill-lime-400" />
                  <Star className="w-5 h-5 fill-lime-400" />
                </div>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {item.text}
                </p>

                <div>
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-gray-500 text-sm">Gym Member</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="plans" className="py-28 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-lime-400 font-semibold mb-4">MEMBERSHIP</p>
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              CHOOSE YOUR PLAN
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-3xl border p-10 ${
                  plan.popular
                    ? "border-lime-400 bg-lime-400/10 scale-105"
                    : "border-white/10 bg-white/5"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-5 right-5 bg-lime-400 text-black text-xs px-3 py-1 rounded-full font-bold">
                    MOST POPULAR
                  </div>
                )}

                <h3 className="text-2xl font-black mb-4">{plan.name}</h3>

                <div className="text-5xl font-black mb-8">{plan.price}</div>

                <div className="space-y-4 mb-10">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-lime-400" />
                      {feature}
                    </div>
                  ))}
                </div>

                <button className="w-full bg-lime-400 text-black py-4 rounded-2xl font-bold hover:scale-105 transition-transform">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(132,204,22,0.15),transparent_50%)]" />

        <div className="max-w-5xl mx-auto relative z-10 text-center" />
        <p className="text-lime-400 font-semibold mb-4">
          START YOUR FITNESS JOURNEY
        </p>

        <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8">
          READY TO
          <br />
          LEVEL UP?
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
          Train with expert coaches, premium equipment, and a results-driven
          fitness community.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <button className="bg-lime-400 text-black px-10 py-5 rounded-2xl font-black hover:scale-105 transition-transform">
            Join Today
          </button>

          <button className="border border-white/20 px-10 py-5 rounded-2xl font-semibold hover:bg-white/10 transition">
            WhatsApp Us
          </button>
        </div>
      </section>
      <div className="fixed bottom-5 right-5 z-50">
        <motion.button
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="bg-lime-400 text-black px-5 py-4 rounded-full font-bold shadow-[0_0_45px_rgba(132,204,22,0.55)] flex items-center gap-3"
        >
          <HeartPulse className="w-5 h-5" />
          Join Now
        </motion.button>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/90 backdrop-blur-xl p-4 flex gap-3">
        <button className="flex-1 bg-lime-400 text-black py-3 rounded-xl font-bold">
          Join Now
        </button>

        <button className="flex-1 border border-white/15 py-3 rounded-xl font-semibold text-white">
          WhatsApp
        </button>
      </div>
      <footer className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
        Concept Fitness Landing Page
        <br />
        Designed & Developed by Akshay Raut
      </footer>
    </div>
  );
}
