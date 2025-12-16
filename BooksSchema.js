// Mongoose model
let mongoose = require("mongoose");

// a Mongoose data schema for books
BookScheme = new mongoose.Schema({
  booktitle: { type: String, required: true },
  PubYear: Number,
  author: String,
  Topic: String,
  formate: String,
});

// exporting
module.exports = mongoose.model("bookmodel", BookScheme, "BookCollection2");
