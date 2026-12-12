const { sql } = require('../db');

exports.getHome = (req, res) => {
  res.status(200).json({
    message: "Backend connected"
  });
};

exports.submitContact = async (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({
      error: "Missing required fields: name, email, message"
    });
  }

  try {
    // Save submission to Neon Postgres database
    await sql.query(
      'INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3)',
      [name, email, message]
    );

    console.log(`[Database Saved] Contact submission from: ${email}`);

    res.status(200).json({
      message: "Message received successfully. Thank you!"
    });
  } catch (error) {
    console.error("Database save failed:", error);
    res.status(500).json({
      error: "Failed to save contact message. Please try again later."
    });
  }
};
