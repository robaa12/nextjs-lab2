import products from "@/data/products";

// GET /api/products  -> list of all products
export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }

  return res.status(200).json({ products, total: products.length });
}
