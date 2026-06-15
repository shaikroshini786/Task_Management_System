const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authModel = require("./authModel");

const register = async (req, res) => {
  try {
    const { full_name, email, mobile, role, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    authModel.createUser(
      { full_name, email, mobile, role, password: hashedPassword },
      (err, result) => {
        if (err) return res.status(500).send("Database Error");
        res.send("User Registered Successfully");
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

const login = (req, res) => {
  const { email, password } = req.body;

  authModel.findUserByEmail(email, async (err, result) => {
    if (err) return res.status(500).send("Server Error");
    if (!result.length) return res.status(404).send("User not found");

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).send("Invalid Password");

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({
      message: "Login Successful",
      token,
      user: { id: user.id, full_name: user.full_name, email: user.email, role: user.role }
    });
  });
};

module.exports = { register, login };