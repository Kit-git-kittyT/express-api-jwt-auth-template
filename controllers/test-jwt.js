import express from "express"
const router = express.Router();
import jwt from "jsonwebtoken"

router.get("/sign-token", (req,res)=>{
    //res.json({message: 'You are here so far'})
const user = {
    _id: 1,
    username: 'test',
    password: 'test',
  };
const token = jwt.sign({user}, process.env.JWT_SECRET);

res.json({token});
});

router.post("/verify-token", (req,res)=>{
    try {
    //res.json({message: 'Token is set to be validated'})
    const token = req.headers.authorization.split(" ")[1];
    const decoded =jwt.verify(token, process.env.JWT_SECRET);

    res.json({ decoded });
  } catch (err) {
    res.status(401).json({ err: "Invalid token." });
  };
});

export default router