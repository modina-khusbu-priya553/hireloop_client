import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID = {
    "seeker_pro" : "price_1UqqEz9WyOBBSipZsxFvum6l",
    "seeker_premium" : "price_1Ur2S89WyOBBSipZn7a59thg",
    "recruiter_growth" : "price_1Ur2St9WyOBBSipZ03VQTYwW",
    "recruiter_enterprise" : "price_1Ur2TX9WyOBBSipZN35VOR18",
}