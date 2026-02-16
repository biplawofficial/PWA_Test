const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected...");
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
};

const ProductSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true
    },
    name: {
        type: String
    }
});

const PriceSchema = new mongoose.Schema({
    product_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const Product = mongoose.model("product", ProductSchema);
const Price = mongoose.model("price", PriceSchema);

module.exports = {
    connectDB,
    Product,
    Price
};
