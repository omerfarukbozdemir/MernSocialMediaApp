const router = require("express").Router();
const User = require("../models/User");
const Post = require("../models/Post");

router.post("/", async(req,res) =>{
    const newPost = await new Post(req.body);
    try {
        const savedPost = await newPost.save(); 
        res.status(200).json("Gönderi Başarıyla Oluşturuldu!");
    } catch (error) {
        res.status(500).send(err);
    }
})

router.put("/:id", async(req,res) =>{
    
    try {
        const post = await Post.findById(req.params.id);
        if(post.userId === req.body.userId){
            await post.updateOne({$set: req.body});
            res.status(200).json("Güncelleme Başarıyla Gerçekleşti!");
        }else{
            res.status(403).json("Sadece Kendi Postunu Güncelleştirebilirsin");
        }
        res.status(200).json(newPost);
    } catch (error) {
        res.status(500).send(err);
    }
})
router.delete("/:id", async(req,res) =>{
    
    try {
        const post = await Post.findById(req.params.id);
        if(post.userId === req.body.userId){
            await post.deleteOne();
            res.status(200).json("Silme Başarıyla Gerçekleşti!");
        }else{
            res.status(403).json("Sadece Kendi Postunu Silebilirsin");
        }
        res.status(200).json(newPost);
    } catch (error) {
        res.status(500).send(err);
    }
})
router.get("/:id", async(req,res) =>{
    
    try {
        const post = await Post.findById(req.params.id);
        res.status(200).json(post);
        res.status(200).json(newPost);
    } catch (error) {
        res.status(500).send(err);
    }
})
router.get("/timeline/:userId", async(req,res) =>{
    
    try {
        const currentUser = await User.findById(req.params.userId);
        const userPosts = await Post.find({userId: currentUser._id});
        const friendPosts = await Promise.all(
            currentUser.followings.map((friendId)=>{
                return Post.find({userId: friendId});
            })
        );
        res.status(200).json(userPosts.concat(...friendPosts));
    } catch (error) {
        res.status(500).send(err);
    }
})
router.get("/profile/:userName", async(req,res) =>{
    
    try {
        const user = await User.findOne({userName: req.params.userName});
        if(!user){
            return res.status(404).json("Kullanıcı Bulunamadı!");
        }
        const posts = await Post.find({userId: user._id});
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).send(err);
    }
})

router.put("/:id/like", async(req,res) =>{
    
    try {
        const post = await Post.findById(req.params.id);
        if(post.likes.includes(req.body.userId)){
            await post.updateOne({$pull: {likes: req.body.userId}});
             res.status(200).json("Beğeni Kaldırıldı!");
        }else{
            await post.updateOne({ $push: { likes: req.body.userId } });

            res.status(200).json("Gönderi Beğenildi!");
        }
       
    } catch (error) {
        res.status(500).send(err);
    }
})





module.exports = router;