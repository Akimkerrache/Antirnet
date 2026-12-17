const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");
const { get } = require("mongoose");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Une erreur est survenue",
    });
  }
};

const getAllClients = async (req, res) => {
  try {
    const users = await User.find({ role: "client" }).select("-password");
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Une erreur est survenue",
    });
  }
};

module.exports = { getAllUsers, getAllClients };
