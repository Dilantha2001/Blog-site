const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const multer = require("multer");
const dotenv = require("dotenv");
const path = require("path");
const { Storage } = require("@google-cloud/storage"); // Import GCS
const connectDB = require("./config/db");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// 1. Google Cloud Storage Setup
const storageGC = new Storage({
  keyFilename: path.join(__dirname, "key.json"), // Oyaage download karapu JSON key file eka
  projectId: process.env.GCP_PROJECT_ID, // Project ID eka .env ekata danna
});
const bucket = storageGC.bucket(process.env.GCP_BUCKET_NAME); // Bucket name eka .env ekata danna

// 2. Multer Setup (Memory Storage)
// Google Cloud ekata upload karaddi file eka RAM eke thiyan inna eka lesiyi
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // Max 5MB
});

// Middlewares
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Database Connection
connectDB();

// Routes
const userRoute = require("./routes/userRoute");
const blogsRoutes = require("./routes/blogsRoute");

// 3. Image Upload Endpoint (Meka separate ekak widiyata thiyaganna puluwan)
app.post("/api/v1/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send({ message: "No file uploaded" });
    }

    // Create a new blob in the bucket
    const blob = bucket.file(`blogs/${Date.now()}-${req.file.originalname}`);
    const blobStream = blob.createWriteStream({
      resumable: false,
      contentType: req.file.mimetype,
    });

    blobStream.on("error", (err) => {
      res.status(500).send({ message: err.message });
    });

    blobStream.on("finish", () => {
      // Public URL eka hadaganna
      const publicUrl = `https://storage.googleapis.com/${bucket.name}/${blob.name}`;
      res.status(200).send({
        success: true,
        url: publicUrl,
      });
    });

    blobStream.end(req.file.buffer);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.use("/api/v1/user", userRoute);
app.use("/api/v1/blogs", blogsRoutes);

app.get("/", (req, res) => {
  res.send("Server is running with Google Cloud Storage!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});