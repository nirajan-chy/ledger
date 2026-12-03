const { JWT_SECRET } = require("../api/env");
const { userModel } = require("../model/user.model");
const jwt = require("jsonwebtoken");

// user register controller
const userRegisterController = async (req, res) => {
  const { email, password, name } = req.body;
  const isExist = await userModel.findOne({
    email: email,
  });

  if (isExist) {
    return res.status(422).json({
      status: false,
      message: "user already exist",
    });
  }

  const user = await userModel.create({
    email,
    password,
    name,
  });

  const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "3d" });
  res.cookie("token", token);
  res.status(201).json({
    status: true,
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });
};

module.exports = {
  userRegisterController,
};
