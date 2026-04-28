const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    brand: String,
    category: String,
    price: {
        type: Number,
        required: true,
        min: [0, "Price must be greater than 0"],
    },
    stockAmount: {
        type: Number,
        default: 0,
        min: [0, "Stock cannot be negative"],
    },
    isOnSale: {
        type: Boolean,
        default: false,
    },
});

module.exports = mongoose.model("Product", productSchema);