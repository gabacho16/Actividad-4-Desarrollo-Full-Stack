const express =require("express");
const Product = require("../models/Products.js");
const { verifyToken, isAdmin } = require("../middleware/auth.middleware.js");
const router = express.Router();


//CREATE
router.post("/", verifyToken, isAdmin, async (req, res) => {
    const product = await Product.create(req.body);
    res.status(201).json(product);
});

//READ ALL
router.get("/", verifyToken, async (req, res) => {
    const products =await Product.find();
    res.status(200).json(products);
});

//READ ONE
router.get("/:id", verifyToken, async (req, res) => {
    const product = await Product.findById(req.params.id);
    res.status(200).json(product);
});

//UPDATE
router.put("/:id", verifyToken, async (req, res) => {

  const { role } = req.user;

  if (role === "admin") {
    // Admin puede modificar todo
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    return res.status(200).json(product);
  }

  if (role === "user") {
    // User solo puede modificar stock
    if (req.body.price || req.body.name) {
      return res.status(403).json({
        message: "El usuario solo puede modificar el stock"
      });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { stock: req.body.stock },
      { new: true }
    );

    return res.status(200).json(product);
  }

});

//DELETE
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

module.exports = router;
