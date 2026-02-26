import express from 'express'
import cors from 'cors'
const app=express();

app.use(cors())
app.use(express.json())

let products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    stock: 25,
    rating: 4.3
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Footwear",
    price: 2499,
    stock: 40,
    rating: 4.5
  },
  {
    id: 3,
    name: "Laptop Stand",
    category: "Accessories",
    price: 999,
    stock: 30,
    rating: 4.2
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Electronics",
    price: 4999,
    stock: 12,
    rating: 4.4
  },
  {
    id: 5,
    name: "Backpack",
    category: "Fashion",
    price: 1599,
    stock: 50,
    rating: 4.1
  }
]
//Get all products
app.get("/products",(req,res)=>{
    res.status(200).json(products)
})

// GET product by id
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
});

//get product by category
app.get("/products/category/:categoryName", (req, res)=> {

  let category = req.params.categoryName;
  let result = [];

  for (let i = 0; i < products.length; i++) {
    if (products[i].category.toLowerCase() === category.toLowerCase()) {
      result.push(products[i]);
    }
  }

  res.status(200).json(result);
})

//add new product
app.post("/products", (req, res)=>{

  let newId = products.length + 1;

  let newProduct = {
    id: newId,
    name: req.body.name,
    category: req.body.category,
    price: req.body.price,
    stock: req.body.stock,
    rating: req.body.rating
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});
//update stocks only
app.put("/products/:id/stock", function(req, res) {

  let id = Number(req.params.id);

  for (let i = 0; i < products.length; i++) {

    if (products[i].id === id) {
      products[i].stock = req.body.stock;
      return res.status(200).json(products[i]);
    }
  }

  res.status(404).json({ message: "Product not found" });
});
//replace full product
app.put("/products/:id", function(req, res) {

  let id = Number(req.params.id);

  for (let i = 0; i < products.length; i++) {

    if (products[i].id === id) {

      products[i].name = req.body.name;
      products[i].category = req.body.category;
      products[i].price = req.body.price;
      products[i].stock = req.body.stock;
      products[i].rating = req.body.rating;

      return res.status(200).json(products[i]);
    }
  }

  res.status(404).json({ message: "Product not found" });
});
//upadte price of product by id
app.put("/products/:id/price", function(req, res) {

  let id = Number(req.params.id);

  for (let i = 0; i < products.length; i++) {

    if (products[i].id === id) {
      products[i].price = req.body.price;
      return res.status(200).json(products[i]);
    }
  }

  res.status(404).json({ message: "Product not found" });
});

const PORT=3000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})