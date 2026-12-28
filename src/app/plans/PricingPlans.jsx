"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@heroui/react";
import { FiCheck } from "react-icons/fi";

const plans = {
  seekers: [
    {
      name: "Free",
      id: "seeker_free",
      price: "$0",
      period: "forever",
      features: ["Browse & save up to 10 jobs", "Apply to up to 3 jobs per month", "Basic profile", "Email alerts"],
    },
    {
      name: "Pro",
      id: "seeker_pro",
      price: "$19",
      period: "month",
      popular: true,
      features: ["Apply to up to 30 jobs per month", "Unlimited saved jobs", "Application tracking", "Salary insights"],
    },
    {
      name: "Premium",
      id: "seeker_premium",
      price: "$39",
      period: "month",
      features: [
        "Everything in Pro",
        "Unlimited applications",
        "Profile boost to recruiters",
        "Early access to new jobs",
        "Priority support",
      ],
    },
  ],
  recruiters: [
    {
      name: "Free",
      id: "recruiter_free",
      price: "$0",
      period: "forever",
      features: [
        "Up to 3 active job posts",
        "Basic applicant management",
        "Standard listing visibility",
        "Great for your first year of hiring",
      ],
    },
    {
      name: "Growth",
      id: "recruiter_growth",
      price: "$49",
      period: "month",
      popular: true,
      features: ["Up to 10 active job posts", "Applicant tracking", "Basic analytics", "Email support"],
    },
    {
      name: "Enterprise",
      id: "recruiter_enterprise",
      price: "$149",
      period: "month",
      features: [
        "Up to 50 active job posts",
        "Advanced analytics dashboard",
        "Featured job listings",
        "Team collaboration",
        "Custom branding",
        "Priority support",
      ],
    },
  ],
};

const PricingPlans = ({ currentPlanId, expiresAtText }) => {
  const [audience, setAudience] = useState("seekers");

  return (
    <div>
      {/* Toggle: job seekers / recruiters */}
      <div className="mx-auto flex w-fit rounded-full border border-white/10 bg-[#111111] p-1">
        <button
          id={`choose-${plans.id}`} 
          type="button"
          aria-pressed={audience === "seekers"}
          onClick={() => setAudience("seekers")}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
            audience === "seekers" ? "bg-[#5C53FE] text-white" : "text-gray-400 hover:text-white"
          }`}
        >
          For Job Seekers
        </button>
        <button
          type="button"
          aria-pressed={audience === "recruiters"}
          onClick={() => setAudience("recruiters")}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
            audience === "recruiters" ? "bg-[#5C53FE] text-white" : "text-gray-400 hover:text-white"
          }`}
        >
          For Recruiters
        </button>
      </div>

      {/* Three plan cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans[audience].map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border bg-[#111111] p-6 ${
              plan.popular ? "border-[#5C53FE]" : "border-white/10"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-6 rounded-full bg-[#5C53FE] px-3 py-1 text-xs font-medium text-white">
                Most Popular
              </span>
            )}

            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="mt-4">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-gray-400">/{plan.period}</span>
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-gray-300">
                  <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8F89FF]" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Free plan goes to sign up. Paid plans go to checkout (Stripe) */}
            {plan.price === "$0" ? (
              <Link
                href="/signup"
                className={buttonVariants({ variant: "outline", className: "mt-8 w-full border-white/20 text-white" })}
              >
                Get Started
              </Link>
            ) : plan.id === currentPlanId ? (
              // the user already has this plan, so it cannot be bought again until it ends
              <div className="mt-8">
                <Button isDisabled className="w-full">
                  Current Plan
                </Button>
                {expiresAtText && (
                  <p className="mt-2 text-center text-xs text-gray-400">Active until {expiresAtText}</p>
                )}
              </div>
            ): (
              <form action="/api/checkout_sessions" method="POST" className="mt-8">
                {/* tell the API which plan was chosen */}
                <input type="hidden" name="audience" value={audience} />
                <input type="hidden" name="plan" value={plan.name} />

                {/* for plan id for payment */}
                <input type="hidden" name="plan_id" value={plan.id}/>
                <Button
                  id={`choose-${plan.id}`} 
                  type="submit"
                  className={`w-full ${plan.popular ? "bg-[#5C53FE] hover:bg-[#4A41E0]" : "bg-white/10 hover:bg-white/20"}`}
                >
                  Choose {plan.name}
                </Button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingPlans;