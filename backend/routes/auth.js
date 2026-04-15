const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async(req,res)=>{
    try{
        const hash = await bcrypt.hash(req.body.password,10);

        const user = await User.create({
            name:req.body.name,
            email:req.body.email,
            password:hash
        });

        res.json(user);
    }catch(err){
        res.status(500).json(err);
    }
});

// LOGIN
router.post("/login", async(req,res)=>{
    try{
        const user = await User.findOne({email:req.body.email});
        if(!user) return res.status(400).json("User not found");

        const ok = await bcrypt.compare(req.body.password,user.password);
        if(!ok) return res.status(400).json("Wrong password");

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET);

        res.json({token,user});
    }catch(err){
        res.status(500).json(err);
    }
});

module.exports = router;