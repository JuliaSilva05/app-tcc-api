import User from "../models/user";
import { hashPassword, comparePassword } from "../helpers/auth";
import jwt from "jsonwebtoken";
import nanoid from "nanoid";

require("dotenv").config();
const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(process.env.SENDGRID_KEY);

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.json({
        error: "Todos os campos devem ser preenchidos",
      });
    };

    if (password.length < 8) {
      return res.json({error: "A senha deve ter no mínimo 8 caracteres"})
    }

    const normalizedEmail = email.toLowerCase();

    const exist = await User.findOne({ email: normalizedEmail, role: role });
    
    if (exist) {
      return res.json({
        error: "E-mail já está em uso",
      });
    };
    
    const hashedPassword = await hashPassword(password);

    const newUser = await new User({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role,
    }).save();

    const token = jwt.sign({ _id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    })

    
    const { ...rest } = newUser._doc;
    
    console.log(newUser, rest, token);

    return res.json({
      token,
      user: rest,
    });
  } catch (err) {
    console.log(err);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const normalizedEmail = email.toLowerCase();
    
    // check if our db has user with that email
    const user = await User.findOne({ email: normalizedEmail, role: role });
    console.log(user)
    if (!user) {
      return res.json({
        error: "Usuário não encontrado",
      });
    }
    
    // check password
    const match = await comparePassword(password, user.password);
    if (!match) {
      return res.json({
        error: "Senha errada",
      });
    }
    
    // create signed token
    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    
    user.password = undefined;
    user.secret = undefined;
    
    res.json({
      token,
      user,
    });
  } catch (err) {
    console.log(err);
    return res.status(400).send("Error. Try again.");
  }
};

// export const forgotPassword = async (req, res) => {
//   const { email } = req.body;
  
//   // find user by email
//   const user = await User.findOne({ email });
  
//   console.log("USER ===> ", user);
  
//   if (!user) {
//     return res.json({ error: "User not found" });
//   }
//   // generate code
//   const resetCode = nanoid(5).toUpperCase();
//   // save to db
//   user.resetCode = resetCode;
//   user.save();
//   // prepare email
//   const emailData = {
//     from: process.env.EMAIL_FROM,
//     to: user.email,
//     subject: "Password reset code",
//     html: "<h1>Your password  reset code is: {resetCode}</h1>"
//   };
// // send email
//   try {
//     const data = await sgMail.send(emailData);
//     console.log(data);
//     res.json({ ok: true });
//   } catch (err) {
//     console.log(err);
//     res.json({ ok: false });
//   }
// };

// export const resetPassword = async (req, res) => {
//   try {
//     const { email, password, resetCode } = req.body;
//     // find user based on email and resetCode
//     const user = await User.findOne({ email, resetCode });
//     // if user not found
//     if (!user) {
//       return res.json({ error: "Email or reset code is invalid" });
//     }
//     // if password is short
//     if (!password || password.length < 8) {
//       return res.json({
//         error: "Password is required and should be 8 characters long",
//       });
//     }
//     // hash password
//     const hashedPassword = await hashPassword(password);
//     user.password = hashedPassword;
//     user.resetCode = "";
//     user.save();
//     return res.json({ ok: true });
//   } catch (err) {
//     console.log(err);
//   }
// };