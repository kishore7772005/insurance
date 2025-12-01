const User = require("../Model/UserModel");

// POST /api/login
// Body: { email, password }
// Returns: { username, email }
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).send("Email and password are required");
    }

    const user = await User.findOne({ email, password }).lean();
    if (!user) {
      return res.status(401).send("Invalid credentials");
    }

    return res.json({ username: user.username, email: user.email });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).send("Server error");
  }
};




