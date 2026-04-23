import "server-only";

import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECTET_KEY, {
  apiVersion: "2024-06-20",

  appInfo: {
    name: "Educonnect",
  },
});
