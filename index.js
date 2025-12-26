const express = require("express");
const app = express();

app.use(express.json());

let orders = [];
let currentId = 1;

app.post("/orders", (req, res) => {
  const { product, quantity, totalPrice } = req.body;

  const newOrder = {
    id: currentId++,
    product,
    quantity,
    totalPrice
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});


app.get("/orders", (req, res) => {
  res.json(orders);
});


app.get("/orders/:id", (req, res) => {
  const id = Number(req.params.id);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({ message: "Order topilmadi" });
  }

  res.json(order);
});

app.put("/orders/:id", (req, res) => {
  const id = Number(req.params.id);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({ message: "Order topilmadi" });
  }

  const { product, quantity, totalPrice } = req.body;

  order.product = product ?? order.product;
  order.quantity = quantity ?? order.quantity;
  order.totalPrice = totalPrice ?? order.totalPrice;

  res.json(order);
});


app.delete("/orders/:id", (req, res) => {
  const id = Number(req.params.id);
  orders = orders.filter(o => o.id !== id);

  res.json({ message: "Order o‘chirildi" });
});

app.listen(3000, () => {
  console.log("Server 3000-portda ishga tushdi");
});
