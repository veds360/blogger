require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Post = require("./models/Post");

const app = express();

app.use(cors());
app.use(express.json());


// CONNECT MONGODB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// GET ALL POSTS
app.get("/posts", async (req, res) => {

    const posts = await Post.find()
    .sort({ createdAt: -1 });

    res.json(posts);
});


// GET SINGLE POST
app.get("/posts/:id", async (req, res) => {

    const post = await Post.findById(
        req.params.id
    );

    res.json(post);
});


// CREATE POST
app.post("/posts", async (req, res) => {

    const post = new Post({
        title: req.body.title,
        content: req.body.content
    });

    await post.save();

    res.json(post);
});


// UPDATE POST
app.put("/posts/:id", async (req, res) => {

    const updatedPost =
    await Post.findByIdAndUpdate(

        req.params.id,

        {
            title: req.body.title,
            content: req.body.content
        },

        { new: true }
    );

    res.json(updatedPost);
});


// DELETE POST
app.delete("/posts/:id", async (req, res) => {

    await Post.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message: "Post deleted"
    });
});


// SEARCH POSTS
app.get("/search/:text", async (req, res) => {

    const posts = await Post.find({

        title: {
            $regex: req.params.text,
            $options: "i"
        }

    });

    res.json(posts);
});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});