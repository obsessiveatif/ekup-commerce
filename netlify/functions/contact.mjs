import { receiver } from "../forms.mjs";
export default receiver("CONTACT");

export const config = {
  path: "/api/contact",
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
