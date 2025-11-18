const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");


// update
router.put("/:id", async(req,res) =>{
     if(req.body.userId === req.params.id || req.body.isAdmin ){
        if(req.body.password){
            try{
                 const salt = await bcrypt.genSalt(10);
                 req.body.password = await bcrypt.hash(req.body.password,salt);

            }catch(err){
                res.status(500).send(err);
            }
        }
        try{
            const user = await User.findByIdAndUpdate(req.params.id, {
                $set: req.body,
            })
            res.status(200).json("Güncelleme Gerçekleşti");
        }catch(err){
            res.status(500).send(err);

        }
     }
});
router.delete("/:id", async(req,res) =>{
     if(req.body.userId === req.params.id || req.body.isAdmin ){
      try{
        const user = await User.findByIdAndDelete(req.params.id);
        res.status(200).json("Hesap Silindi!");

      }catch(err){
         res.status(500).send(err);
      }
     }
});
router.get("/", async(req,res) =>{
     const userId  = req.query.userId;
     const username = req.query.userName;
     try{
        const user = userId ? await User.findById(userId) : await User.findOne({userName: username});
        res.status(200).json(user);

     }catch(err){
         res.status(500).send(err);

     }
});
router.get("/list", async(req,res) =>{
    
     try{
        const users = await User.find({});
        res.status(200).json(users);
     }catch(err){
        res.status(500).send(err);

     }
});
router.put("/:id/follow", async(req,res) =>{
    if(req.body.userId !== req.params.id){
        try{
            const user = await User.findById(req.params.id);
            const currentUser = await User.findById(req.body.userId);
            if(!user.followers.includes(req.body.userId)){
                await user.updateOne({$push: {followers: req.body.userId}})
                await currentUser.updateOne({$push: {followings: req.params.id}})
                res.status(200).json("Kullanıcı Başarılı bir şekilde takip edildi!  ");
            }else{
                res.status(403).send("Bu Kullanıcıyı Çoktan takip ediyorsunuz!");
            }

        }catch(err){
            res.status(500).send(err);

        }
    }else{
        res.status(403).send("Kendini Takip Edemezsin!");
    }
});
router.put("/:id/unfollow", async(req,res) =>{
    if(req.body.userId !== req.params.id){
        try{
            const user = await User.findById(req.params.id);
            const currentUser = await User.findById(req.body.userId);
            if(user.followers.includes(req.body.userId)){
                await user.updateOne({$pull: {followers: req.body.userId}})
                await currentUser.updateOne({$pull: {followings: req.params.id}})
                res.status(200).json("Kullanıcı Başarılı bir şekilde takipten çıkarıldı!");
            }else{
                res.status(403).send("Kullanıcıyı Takip Etmiyorsunuz!");
            }

        }catch(err){
            res.status(500).send(err);

        }
    }else{
        res.status(403).send("Kendini Takipten Çıkaramazsın!");
    }
});

router.get("/friends/:userId", async(req,res)=>{
    try {
        const user = await User.findById(req.params.userId);
        const friends = await Promise.all(
            user.followings.map((friendId) =>{
                return User.findById(friendId);
            })
        );
        let friendList = [];
        friends.map ((friend )=>{
            const {_id, userName, fullName, profilePicture} =friend;
            friendList.push({_id,userName,fullName,profilePicture});
        })
        res.status(200).json(friendList)
    } catch (error) {
        res.status(500).json(error);
    }
})
module.exports = router;