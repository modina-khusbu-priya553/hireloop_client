import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { PLAN_PRICE_ID, stripe } from '@/lib/stripe';
import { getUserSession } from '@/lib/core/session';
import { getActiveSubscription } from '@/lib/actions/subscription';



export async function POST(request) {
  try {
    const headersList = await headers()
    const origin = headersList.get('origin')

    // request form data from pricing page according to planId

    const formData = await request.formData()
    const planId = formData.get('plan_id')
    const priceId = PLAN_PRICE_ID[planId];

    // user data
    const user = await getUserSession();

    // the user already has this plan and it is not expired yet -> do not sell it again
    const activeSubscription = await getActiveSubscription(user.email);
    if (activeSubscription?.planId === planId) {
      return NextResponse.redirect(`${origin}/plans`, 303)
    }

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      customer_email: user?.email,
      line_items: [
        {
          // Provide the exact Price ID (for example, price_1234) of the product you want to sell
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',

      // metadata for planId to update in database
      metadata: {planId},
      success_url: `${origin}/plans/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/plans`,
      // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
      // integration_identifier: '{{INTEGRATION_ID}}',
    });
    return NextResponse.redirect(session.url, 303)
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 }
    )
  }
}