 const db = require("../config/db");
 const bcrypt = require("bcrypt");

 const userModel = require("../models/userModel");

 const getAllUsers = (req, res) => {

    userModel.getAllUsers((err, result) => {

        if(err){
            console.log(err);
            return res.send("Error");
        }

        res.json(result);

    });

};

 const getUserById = (req, res) => {

    const userId = req.params.id;

    userModel.getUserById(userId, (err, result) => {

        if(err){
            console.log(err);
            return res.send("Error fetching user");
        }

        res.json(result);

    });

};

 const createUser = async (req, res, next) => {
  try {
    const { full_name, email, mobile, role, password } = req.body;

    if (!full_name || !email || !mobile || !role || !password) {
      return res.status(400).send("All fields are required");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    userModel.createUser(
      {
        full_name,
        email,
        mobile,
        role,
        password: hashedPassword,
      },
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).send("Email already exists");
          }

          return next(err);
        }

        res.status(201).json({
          message: "User Created Successfully",
        });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

const updateUser = (req, res) => {

    const userId = req.params.id;

    userModel.updateUser(userId, req.body, (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Error updating user");
        }

        res.send("User updated successfully");

    });

};

 const deleteUser = (req, res) => {

    const userId = req.params.id;

    userModel.deleteUser(userId, (err, result) => {

        if(err){
            console.log(err);
            return res.send("Error deleting user");
        }

        res.send("User deleted successfully");

    });

};

  module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};