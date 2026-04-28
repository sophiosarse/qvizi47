const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.post("/", async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const { category, maxPrice, lowStock } = req.query;

        let filter = {};

        if (category) {
            filter.category = category;
        }

        if (maxPrice) {
            filter.price = { $lte: Number(maxPrice) };
        }

        if (lowStock === "true") {
            filter.stockAmount = { $lt: 5 };
        }

        const products = await Product.find(filter);
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.patch("/:id", async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const result = await Product.deleteOne({ _id: req.params.id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "პროდუქტი წარმატებით წაიშალა" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post("/sell/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        if (product.stockAmount === 0) {
            return res.status(400).json({
                message: "მარაგი ამოწურულია, გაყიდვა შეუძლებელია",
            });
        }

        product.stockAmount -= 1;
        await product.save();

        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;