const Product = require("../models/Product");

exports.createProduct = async (req, res) => {

  try {

    const { name, price, quantity, category } = req.body;

    const product = await Product.create({
      name,
      price,
      quantity,
      category
    });

    res.status(201).json({
      success: true,
      message: "Product created",
      product
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

};