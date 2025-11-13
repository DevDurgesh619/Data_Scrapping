import mongoose from "mongoose";
import * as fs from "fs";
import * as XLSX from "xlsx/xlsx.mjs";
import Property from "./models/Property.js";
// ensure the xlsx module knows how to read from node's fs
XLSX.set_fs(fs);import dotenv from "dotenv";


dotenv.config();
console.log("Mongo URI loaded from .env:", process.env.MONGODB_URI);


const filePath = "./baanknet_properties_with_links.xlsx";

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}

function readExcelFile(filePath) {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet);
  return rows;
}

function formatProperties(rows) {
  return rows.map((row, index) => ({
    id: index + 1,
    title: row["Summary Description"] || "Unknown Title",
    bank: row["Bank Name"] || "N/A",
    price: parseInt(row["Price"] || 0),
    auction: row["Auction Start DateTime"] || "N/A",
    city: row["City"] || "N/A",
    photo: "/pexels-binyaminmellish-186077.jpg", // hardcoded photo
    link: row["link"] || "",
  }));
}

async function uploadData() {
  await connectDB();
  const rows = readExcelFile(filePath);
  const formatted = formatProperties(rows);

  console.log(`Uploading ${formatted.length} properties...`);

  try {
    await Property.deleteMany({}); // optional: clears old entries
    await Property.insertMany(formatted);
    console.log("✅ Successfully uploaded all properties!");
  } catch (err) {
    console.error("❌ Upload failed:", err);
  } finally {
    mongoose.connection.close();
  }
}

uploadData();
