const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");
const {
  sendUserRegistrationNotifications,
} = require("../../services/email-notifications");

// ====================== REGISTER ======================
const registerUser = async (req, res) => {
  const { userName, email, phone, password } = req.body;

  try {
    // Check if email or username already exists
    const existingUser = await User.findOne({ $or: [{ email }, { userName }] });
    if (existingUser) {
      return res.json({
        success: false,
        message:
          "Un utilisateur existe déjà avec cet email ou ce nom d'utilisateur",
      });
    }

    const hashPassword = await bcrypt.hash(password, 12);

    const newUser = new User({
      userName,
      email,
      phone: phone || "---",
      password: hashPassword,
      role: "client",
    });

    await newUser.save();

    sendUserRegistrationNotifications(newUser)
      .then(({ welcome, admin }) => {
        if (welcome.status === "rejected") {
          console.error(
            "Welcome email failed:",
            welcome.reason?.message || welcome.reason,
          );
        }
        if (admin.status === "rejected") {
          console.error(
            "Admin registration email failed:",
            admin.reason?.message || admin.reason,
          );
        }
      })
      .catch((error) => {
        console.error(
          "Registration notification setup failed:",
          error.message,
        );
      });

    res.status(200).json({
      success: true,
      message: "Inscription réussie",
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Une erreur est survenue",
    });
  }
};

// ====================== LOGIN (Email OR Phone) ======================
const loginUser = async (req, res) => {
  const { identifier, password } = req.body;

  try {
    const checkUser = await User.findOne({
      $or: [{ email: identifier }, { phone: identifier }],
    });

    if (!checkUser) {
      return res.json({
        success: false,
        message: "Utilisateur non trouvé ! Veuillez vous inscrire d'abord",
      });
    }

    const checkPasswordMatch = await bcrypt.compare(
      password,
      checkUser.password,
    );
    if (!checkPasswordMatch) {
      return res.json({
        success: false,
        message: "Mot de passe incorrect !",
      });
    }

    const token = jwt.sign(
      {
        id: checkUser._id,
        role: checkUser.role,
        email: checkUser.email,
        userName: checkUser.userName,
        phone: checkUser.phone,
      },
      process.env.JWT_SECRET, // Updated to use env variable
      { expiresIn: "12h", algorithm: "HS256" },
    );

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // true in production
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // 'none' for cross-site
        maxAge: 12 * 60 * 60 * 1000, // 12 hours
      })
      .json({
        success: true,
        message: "Connexion réussie",
        user: {
          id: checkUser._id,
          email: checkUser.email,
          phone: checkUser.phone,
          userName: checkUser.userName,
          role: checkUser.role,
        },
      });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Une erreur est survenue",
    });
  }
};

const logoutUser = (req, res) => {
  res
    .clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    })
    .json({
      success: true,
      message: "Logged out successfully!",
    });
};

const authMiddleware = async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token)
    return res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });
  }
};

module.exports = { registerUser, loginUser, logoutUser, authMiddleware };
