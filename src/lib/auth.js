import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.AUTH_DB_NAME);

export const auth = betterAuth({

    emailAndPassword: { 
    enabled: true, 
  }, 
  
  database: mongodbAdapter(db, {
    client,
  }),

  // role based user

  user: {
    additionalFields: {
      userRole: {
        default: "seeker", // Default role
      },
      plan: {
        default: "seeker_free" //default plan
      }
    }
  }

});