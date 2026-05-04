const mongoose = require("mongoose");

const sectionSchema = new mongoose.Schema({
  title: String,
  items: [String],
});

const menuSchema = new mongoose.Schema({
  name: String,
  section: [sectionSchema],
});

module.exports = mongoose.model("Menu", menuSchema);