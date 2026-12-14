
const mongoose = require("mongoose");
const XLSX = require("xlsx");
const path = require("path");
const crypto = require("crypto");
require("dotenv").config();

const Alumni = require("../models/Alumni");

// Workbook location:
// backend/data/Alumni Data - ICE.xlsx
const FILE_PATH =
  process.argv[2] ||
  path.join(__dirname, "../data/Alumni Data - ICE.xlsx");

const normalize = (value) =>
  String(value ?? "").trim().replace(/\s+/g, " ");

const createImportKey = (batch, name, company) => {
  const value = [
    batch,
    normalize(name).toLowerCase(),
    normalize(company).toLowerCase()
  ].join("|");

  return crypto.createHash("sha256")
    .update(value)
    .digest("hex");
};

const normalizeHeader = (value) =>
  String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");

async function importAlumni() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env");
    }

    const workbook = XLSX.readFile(FILE_PATH);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");
    console.log("Reading workbook:", FILE_PATH);

    const operations = [];
    const batchCounts = {};
    let skipped = 0;

    const validBatches = ["2019", "2020", "2021", "2022", "2023", "2024"];

    for (const sheetName of workbook.SheetNames) {
      if (!validBatches.includes(sheetName)) {
        console.log(`Skipping unexpected sheet: ${sheetName}`);
        continue;
      }

      const batch = Number(sheetName);
      const sheet = workbook.Sheets[sheetName];

      const rows = XLSX.utils.sheet_to_json(sheet, {
        defval: "",
        raw: false
      });

      batchCounts[batch] = 0;

      for (const row of rows) {
        // Detect columns regardless of capitalization
        const normalizedRow = {};

        for (const [key, value] of Object.entries(row)) {
          normalizedRow[normalizeHeader(key)] = value;
        }

        const name = normalize(normalizedRow.name);
        const company = normalize(normalizedRow.company);

        // Skip empty rows and rows without names
        if (!name) {
          skipped++;
          continue;
        }

        const importKey = createImportKey(
          batch,
          name,
          company
        );

        operations.push({
          updateOne: {
            filter: { importKey },
            update: {
              $set: {
                name,
                batch,
                company,
                status: "approved",
                isActive: true,
                registrationSource: "admin"
              },
              $setOnInsert: {
                importKey
              }
            },
            upsert: true
          }
        });

        batchCounts[batch]++;
      }

      console.log(
        `Batch ${batch}: ${batchCounts[batch]} alumni found`
      );
    }

    if (operations.length === 0) {
      console.log("No valid alumni records found.");
      return;
    }

    const result = await Alumni.bulkWrite(operations, {
      ordered: false
    });

    console.log("\n========== IMPORT SUMMARY ==========");
    console.log("Records processed:", operations.length);
    console.log("New records inserted:", result.upsertedCount);
    console.log("Existing records updated:", result.modifiedCount);
    console.log("Blank rows skipped:", skipped);

    console.log("\nBatch-wise records:");
    console.table(batchCounts);

    console.log("\nAlumni import completed successfully.");

  } catch (error) {
    console.error("Import failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

importAlumni();
