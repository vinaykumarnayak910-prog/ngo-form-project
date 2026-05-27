const express = require("express");
const cors = require("cors");

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

// test route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// get all contacts
app.get("/api/contacts", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM contacts ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.log(error);

    res.status(500).json(error);
  }
});

// add contact
app.post("/api/contacts", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    await pool.query(
      "INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3)",
      [name, email, message]
    );

    res.json({
      message: "Contact added successfully"
    });
  } catch (error) {
    console.log(error);

    res.status(500).json(error);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});