import mongoose from "mongoose";

const { Schema, models } = mongoose;

const PropertySchema = new Schema({
  id: Number,
  title: String,
  bank: String,
  price: Number,
  auction: String,
  city: String,
  photo: String,
  link: String,
});

export default models.Property || mongoose.model("Property", PropertySchema);
