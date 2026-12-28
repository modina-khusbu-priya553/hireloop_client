import Link from 'next/link'
import { redirect } from 'next/navigation'
import { buttonVariants } from '@heroui/react'
import { FiCheck, FiAlertCircle } from 'react-icons/fi'
import { stripe } from '@/lib/stripe'
import { getUserSession } from '@/lib/core/session'
import { postSubscriptionData } from '@/lib/actions/subscription'

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams

  if (!session_id)
    throw new Error('Please provide a valid session_id (`cs_test_...`)')

  const {
    status,
    customer_details,
    amount_total,
    currency,
    metadata
  } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ['line_items', 'payment_intent']
  })

  if (status === 'open') {
    return redirect('/')
  }

  if (status === 'complete') {
    // check who and what buy
    const user = await getUserSession()

    const subsInfo = {
      email: user?.email || customer_details?.email, // Stripe field is "email", not "customerEmail"
      planId: metadata?.planId,
      stripeSessionId: session_id, // so a page refresh does not save it twice
    }

    // update the user table about the new plan
    const result = await postSubscriptionData(subsInfo)
    

    // 1900 -> "$19.00"
    const amount = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'usd',
    }).format((amount_total || 0) / 100)

    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-white/10 bg-[#111111] p-8 text-center text-white">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 text-green-400">
            <FiCheck className="h-8 w-8" />
          </div>

          <h1 className="mt-5 text-2xl font-bold">Payment successful</h1>
          <p className="mt-2 text-sm text-gray-400">
            Thank you for your purchase! A confirmation email will be sent to{' '}
            <span className="text-white">{customer_details?.email}</span>.
          </p>

          {/* Amount paid */}
          <div className="mt-6 flex w-full items-center justify-between rounded-lg bg-[#1c1c1e] px-4 py-3 text-sm">
            <span className="text-gray-400">Amount paid</span>
            <span className="font-semibold">{amount}</span>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/dashboard"
              className={buttonVariants({ variant: 'primary', className: 'bg-[#5C53FE] hover:bg-[#4A41E0]' })}
            >
              Go to Dashboard
            </Link>
            <Link
              href="/jobs"
              className={buttonVariants({ variant: 'outline', className: 'border-white/20 text-white' })}
            >
              Browse Jobs
            </Link>
          </div>

          <p className="mt-6 text-xs text-gray-500">Questions about your payment? Contact our support team.</p>
        </div>
      </div>
    )
  }

  // any other status (for example "expired")
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-white/10 bg-[#111111] p-8 text-center text-white">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/15 text-red-400">
          <FiAlertCircle className="h-8 w-8" />
        </div>
        <h1 className="mt-5 text-2xl font-bold">Payment not completed</h1>
        <p className="mt-2 text-sm text-gray-400">Something went wrong with your payment. Please try again.</p>
        <Link
          href="/plans"
          className={buttonVariants({ variant: 'primary', className: 'mt-6 bg-[#5C53FE] hover:bg-[#4A41E0]' })}
        >
          Back to Plans
        </Link>
      </div>
    </div>
  )
}