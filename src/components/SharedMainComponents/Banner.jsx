"use client";
import Image from "next/image";
import Link from "next/link";
import globe from "../../../public/images/globe.png";
import { LuSearch, LuMapPin, LuBriefcase, LuBuilding2, LuUsers, LuStar } from "react-icons/lu";
import { motion } from "motion/react";

const trending = ["Product Designer", "AI Engineering", "Dev-ops Engineer"];

const stats = [
  { value: "50K", label: "Active Jobs", Icon: LuBriefcase },
  { value: "12K", label: "Companies", Icon: LuBuilding2 },
  { value: "2M", label: "Job Seekers", Icon: LuUsers },
  { value: "97%", label: "Satisfaction Rate", Icon: LuStar },
];

export default function Banner() {
  return (
    <div className="-mt-16.5 bg-black text-white">
      {/* First section: heading and search */}
      <section className="flex flex-col items-center relative z-10 bg-gradient-to-b from-[#222222] to-transparent px-4 pb-16 pt-36 text-center">
        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 font-mono text-sm">
          💼 <span className="font-bold">50,000+</span>{" "}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-gray-400"
          >
            NEW JOBS THIS MONTH
          </motion.span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8 text-xl md:text-4xl font-bold lg:text-5xl"
        >
          Find Your Dream Job Today
        </motion.h1>
        <p className="mt-4 max-w-xl text-gray-400">
          HireLoop connects top talent with world-class companies. Browse thousands of curated
          opportunities and land your next role — faster.
        </p>

        <form
          action="/jobs"
          className="mt-10 flex w-full max-w-2xl flex-col gap-2 rounded-xl border border-white/10 bg-[#111111] p-2 sm:flex-row sm:items-center"
        >
          <label className="flex flex-1 items-center gap-3 px-3 py-2">
            <LuSearch className="h-5 w-5 shrink-0" />
            <input
              name="q"
              aria-label="Job title, skill or company"
              placeholder="Job title, skill or company"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <div className="hidden h-6 w-px bg-white/20 sm:block" />
          <label className="flex flex-1 items-center gap-3 px-3 py-2">
            <LuMapPin className="h-5 w-5 shrink-0" />
            <input
              name="location"
              aria-label="Location or Remote"
              placeholder="Location or Remote"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <button
            type="submit"
            aria-label="Search"
            className="flex h-10 items-center justify-center rounded-lg bg-[#5C53FE] hover:bg-[#4A41E0] sm:w-10"
          >
            <LuSearch className="h-5 w-5" />
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-sm text-gray-400">Trending Position</span>
          {trending.map((item) => (
            <Link
              key={item}
              href={`/jobs?q=${encodeURIComponent(item)}`}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs hover:bg-white/10"
            >
              {item}
            </Link>
          ))}
        </div>
      </section>

      {/* Second section: globe behind the text and cards */}
      <section className="relative -mt-32 overflow-hidden px-4 pb-8 pt-[clamp(300px,33vw,475px)]">
        <Image
          src={globe}
          alt="background globe"
          sizes="(max-width: 900px) 900px, 100vw"
          className="pointer-events-none absolute left-1/2 top-0 h-auto w-[max(100%,900px)] max-w-[1440px] -translate-x-1/2"
        />

        <div className="relative mx-auto w-full max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-center text-xl md:text-2xl text-gray-300 lg:text-3xl"
          >
            Assisting over <span className="font-semibold text-white">15,000 job seekers</span>
            <br />
            find their dream positions.
          </motion.h2>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(({ value, label, Icon }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, delay: index * 0.12 },
                }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-xl border border-white/10 bg-gradient-to-b from-black to-[#1a1a1a] p-4 transition-colors hover:border-[#5C53FE]/60"
              >
                <Icon className="h-5 w-5" />
                <p className="mt-10 text-4xl font-semibold">{value}</p>
                <p className="mt-2 text-sm text-gray-300">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}