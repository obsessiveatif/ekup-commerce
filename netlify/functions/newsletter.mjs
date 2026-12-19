import { receiver } from "../forms.mjs";
export default receiver("NEWSLETTER");

export const config = {
  path: "/api/newsletter",
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
