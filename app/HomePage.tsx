"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Coffee,
  GraduationCap,
  Utensils
} from "lucide-react";
import Image, { type ImageLoaderProps } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Clients from "@/components/custom/Clients";

function unsplashImage({ src, width }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  return url.toString();
}

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop",
  },
  {
    image: "https://images.unsplash.com/photo-1538334421852-687c439c92f4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
  }
];

const services = [
  {
    title: "College Hostel Mess Management",
    href: "/services/Mess",
    description: "Recurring meal service for college and university hostels. Discuss menus, meal schedules and staffing for your campus.",
    icon: <Utensils size={32} />,
  },
  {
    title: "School and College Canteens",
    href: "/services/cafeteria",
    description: "Explore daytime canteen and cafeteria services for schools and colleges.",
    icon: <GraduationCap size={32} />,
  },
  {
    title: "Hospital Catering",
    href: "/services/hospital",
    description: "Meal services for patients, hospital staff and visitors.",
    icon: <Coffee size={32} />,
  },
];

const stories = [
  {
    id: 1,
    title: "Indian Menu Ideas",
    excerpt: "Browse dishes and presentation ideas in our food gallery.",
    image: "/chef-home.png",
    href: "/gallery",
  },
  {
    id: 2,
    title: "Corporate Event Catering",
    excerpt: "Explore menus and meal service for workplace events.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
    href: "/services/corporate",
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-white overflow-x-hidden selection:bg-[#4ACF50] selection:text-white">

      {/* HERO SECTION WITH CAROUSEL */}
      <section className="relative min-h-[95svh] w-full flex items-center justify-center overflow-hidden py-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <Image
              src={heroSlides[currentSlide].image}
              loader={unsplashImage}
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority={currentSlide === 0 ? "high" : "auto"}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="container mx-auto px-6 relative z-20 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tighter mb-6 leading-[1.1]">
              College Hostel Mess Management <span className="text-[#4ACF50]">in Delhi NCR</span>
            </h1>
            <p className="text-lg md:text-2xl text-zinc-200 max-w-2xl mx-auto mb-8 font-medium">
              Recurring meal service for college and university hostels. Plan menus, meal timings and kitchen responsibilities around your campus.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

              <Link href="/services/Mess" className="w-full sm:w-auto px-8 py-5 bg-white text-[#1e1b4b] rounded-full font-black text-lg shadow-[6px_6px_0px_0px_#E91E63] hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#E91E63] transition-all flex items-center justify-center gap-2 border-2 border-[#1e1b4b]">
                Explore Hostel Mess Services
              </Link>
              <Link href="/contact" className="w-full sm:w-auto rounded-full border-2 border-[#1e1b4b] bg-[#4ACF50] px-8 py-5 text-lg font-black text-[#1e1b4b] hover:bg-[#3eb544]">
                Request a Mess Proposal
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={currentSlide === i}
              onClick={() => setCurrentSlide(i)}
              className={`h-3 transition-all duration-300 rounded-full border-2 border-white ${currentSlide === i ? "w-12 bg-[#4ACF50]" : "w-3 bg-white/50"}`}
            />
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 px-6 container mx-auto relative" id="services">
        {/* Decorative Blobs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FF9800] rounded-full blur-3xl opacity-20 -z-10" />
        <div className="absolute top-40 right-10 w-40 h-40 bg-[#E91E63] rounded-full blur-3xl opacity-20 -z-10" />

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#1e1b4b] tracking-tighter mb-4 transform -rotate-1">Campus and Institutional Catering</h2>
          <p className="text-lg text-[#1e1b4b]/70 max-w-2xl mx-auto font-bold">
            Our main service is college hostel mess management. We also offer canteen and other institutional catering services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.href}
              whileHover={{ y: -10, rotate: i % 2 === 0 ? 1 : -1 }}
              className={`bg-white p-8 rounded-[40px] border-[3px] border-[#1e1b4b] shadow-[8px_8px_0px_0px_#1e1b4b] flex flex-col items-start text-left relative overflow-hidden group transition-all`}
            >
              <div className={`${i === 0 ? 'bg-[#4ACF50]' : i === 1 ? 'bg-[#FF9800]' : 'bg-[#E91E63]'} p-5 rounded-2xl text-[#1e1b4b] mb-8 shadow-sm border-2 border-[#1e1b4b] group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-black text-[#1e1b4b] mb-4 tracking-tight">{service.title}</h3>
              <p className="text-[#1e1b4b]/80 leading-relaxed mb-6 font-medium">
                {service.description}
              </p>
              <Link href={service.href} className={`mt-auto font-black flex items-center gap-2 group/link ${i === 0 ? 'text-[#4ACF50]' : i === 1 ? 'text-[#FF9800]' : 'text-[#E91E63]'}`}>
                Explore {service.title} <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TASTE STORIES SECTION */}
      <section className="py-24 bg-[#1e1b4b] text-white overflow-hidden relative">
        {/* Background Blobs for Dark Section */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4ACF50] rounded-full blur-[150px] opacity-20" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#E91E63] rounded-full blur-[150px] opacity-20" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 text-white">Food and Event Catering</h2>
              <p className="text-[#4ACF50] text-lg max-w-xl font-bold">
                Browse food presentation ideas or explore catering for a corporate event.
              </p>
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#1e1b4b] border-4 border-[#4ACF50] rounded-full font-black hover:bg-[#4ACF50] hover:text-[#1e1b4b] transition-colors shadow-[4px_4px_0px_0px_#4ACF50]">
              View Gallery <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {stories.map((story) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative h-[400px] w-full rounded-[48px] overflow-hidden mb-8">
                  <Image
                    src={story.image}
                    loader={story.image.startsWith("https://images.unsplash.com/") ? unsplashImage : undefined}
                    alt={story.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-3xl font-black mb-4 group-hover:text-[#4ACF50] transition-colors leading-tight">
                  {story.title}
                </h3>
                <p className="text-gray-300 text-lg mb-6 max-w-2xl font-medium">
                  {story.excerpt}
                </p>
                <Link href={story.href} className="text-[#4ACF50] font-black text-lg inline-flex items-center gap-2 hover:translate-x-2 transition-transform">
                  Explore {story.title} <ArrowRight size={20} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOSTEL MESS PROPOSAL DETAILS */}
      <section className="py-24 bg-[#4ACF50] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#1e1b4b]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-7xl font-black text-[#1e1b4b] tracking-tighter mb-8 leading-none drop-shadow-sm">
                Plan your hostel mess proposal
              </h2>
              <div className="space-y-6">
                {[
                  "College name and campus location",
                  "Estimated residents and meals per day",
                  "Meal schedule, dietary needs and campus facilities",
                  "Target start date and tender requirements"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 text-[#1e1b4b]">
                    <div className="bg-white p-1 rounded-full">
                      <CheckCircle2 className="text-[#4ACF50]" size={24} />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="mt-12 inline-block bg-[#1e1b4b] text-white px-10 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-[6px_6px_0px_0px_#ffffff] border-2 border-white">
                Discuss Your Mess Requirements
              </Link>
            </div>
            <div className="relative">
              <div className="relative h-[600px] rounded-[64px] overflow-hidden shadow-[12px_12px_0px_0px_#1e1b4b] border-[4px] border-[#1e1b4b]">
                <Image src="/delight-home.png" alt="Canteen dining area" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>

            </div>
          </div>
        </div>
      </section>

      <Clients />

      {/* FOOTER CTA */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6">
          <div className="bg-[#E91E63] rounded-[64px] p-8 sm:p-14 lg:p-20 relative overflow-hidden border-[4px] border-[#1e1b4b] shadow-[12px_12px_0px_0px_#4ACF50]">
            <div className="relative z-10">
              <div className="bg-white w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-8 border-2 border-[#1e1b4b] shadow-[4px_4px_0px_0px_#1e1b4b]">
                <ChefHat size={48} className="text-[#E91E63]" />
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6 drop-shadow-sm">Planning your next hostel mess contract?</h2>

              <p className="text-xl text-white/90 max-w-2xl mx-auto mb-12 font-bold">
                Share your campus requirements with Delhi Delight so we can discuss the scope of service.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

                <Link href="/contact" className="bg-white text-[#1e1b4b] px-10 py-5 rounded-full font-black text-xl shadow-[6px_6px_0px_0px_#1e1b4b] hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#1e1b4b] transition-all w-full sm:w-auto border-2 border-[#1e1b4b]">
                  Request a Mess Proposal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
