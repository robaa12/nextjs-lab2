import products from "@/data/products";

// GET /api/products/:id  -> a single product by id
export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }

  const { id } = req.query;
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return res.status(404).json({ message: `Product ${id} not found` });
  }

  return res.status(200).json(product);
}
