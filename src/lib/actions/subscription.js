import { serverFetch, serverMutation } from "../core/server"

export const postSubscriptionData = async (subscriptionData) =>{
    return serverMutation('/api/subscriptions', subscriptionData)
   
}

// get active subscription
export const getActiveSubscription = async (userEmail) =>{
    return serverFetch(`/api/subscriptions/active?email=${userEmail}`);

}
