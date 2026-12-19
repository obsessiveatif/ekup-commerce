import { products } from "../scripts/products.js";
export function GET() {
  return Response.json(products);
}
