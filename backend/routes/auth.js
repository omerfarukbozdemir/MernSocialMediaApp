const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");


router.post("/register", async(req,res) =>{
     try{
        const{fullName, userName, email, password, bio, profilePicture} = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        

        const newUser = new User({
            fullName,
            userName,
            email,
            password: hashedPassword,
            bio,
            profilePicture,
        });

        const user = await newUser.save();
        res.status(200).json(user);

     }catch(err){
        res.status(500).json(err);
        
     }
})

router.post("/login", async(req,res) =>{
    try{
        const user = await User.findOne({email: req.body.email});
        !user && res.status(404).send("Kullanıcı Bulunamadı");
        const validPassword = await bcrypt.compare(req.body.password,user.password);
        if(!validPassword){
            res.status(403).send("Yanlış Şifre!");
        }else{
            res.status(200).json(user);
        }
    }catch(err){
        res.status(500).json(err);
    }
})
module.exports = router;