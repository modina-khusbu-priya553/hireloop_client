import { FiChevronDown } from "react-icons/fi";
import PricingPlans from "./PricingPlans";
import { getUserSession } from "@/lib/core/session";
import { getActiveSubscription } from "@/lib/actions/subscription";


// Change these answers to match your real policy
const faqs = [
  {
    question: "How do I cancel my subscription?",
    answer:
      "You can cancel at any time from your account settings. Your plan stays active until the end of the current billing period, and you will not be charged again.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "If you are not happy with a paid plan, contact our support team shortly after your payment and we will review your refund request.",
  },
  {
    question: "Which payment methods do you accept?",
    answer: "We accept major credit and debit cards. Payments are processed securely by our payment provider.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Yes. You can upgrade or downgrade your plan at any time. When you upgrade, the new features are available right away.",
  },
];

const PricingPage = async() => {
  // the plan the user has now (only if it is not expired)
  const user = await getUserSession();

  const userEmail = user?.email
  const activeSubscription = await getActiveSubscription(userEmail);

  // text is made here on the server, so the server and the browser show the same date
  const expiresAtText = activeSubscription?.expiresAt
    ? new Date(activeSubscription.expiresAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 text-white sm:px-6 lg:px-8">
      {/* Heading */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold sm:text-5xl">Simple, transparent pricing</h1>
        <p className="mx-auto mt-3 max-w-2xl text-gray-400">
          Choose the plan that fits your goals. Start for free and upgrade when you need more.
        </p>
      </div>

      {/* Toggle and plan cards */}
      <PricingPlans currentPlanId={activeSubscription?.planId} expiresAtText={expiresAtText}/>

      {/* FAQ */}
      <div className="mx-auto mt-20 max-w-3xl">
        <h2 className="text-center text-2xl font-bold">Frequently asked questions</h2>

        <div className="mt-8 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-xl border border-white/10 bg-[#111111] p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
                {faq.question}
                <FiChevronDown className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-6 text-gray-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;