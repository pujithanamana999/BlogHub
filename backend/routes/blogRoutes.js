
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Blog = require("../models/Blog");
const authMiddleware = require("../middleware/authMiddleware");

// Validate MongoDB Blog ID
const validateBlogId = (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
            message: "Invalid blog ID"
        });
    }
    next();
};

// CREATE BLOG - Login required
router.post("/blogs", authMiddleware, async (req, res) => {
    try {
        const { title, content, category } = req.body;

        if (!title || !content || !category) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const newBlog = new Blog({
            title: title.trim(),
            content,
            category,
            author: req.user.name,
            user: req.user.id
        });

        const savedBlog = await newBlog.save();

        return res.status(201).json({
            message: "Blog created successfully",
            blog: savedBlog
        });

    } catch (error) {
        console.error("Create blog error:", error.message);
        return res.status(500).json({ message: "Server error" });
    }
});

// GET LOGGED-IN USER'S BLOGS
router.get("/blogs", authMiddleware, async (req, res) => {
    try {
        const blogs = await Blog.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Your blogs fetched successfully",
            blogs
        });

    } catch (error) {
        console.error("Get blogs error:", error.message);
        return res.status(500).json({ message: "Server error" });
    }
});

// GET SINGLE BLOG - Owner only
router.get("/blogs/:id", authMiddleware, validateBlogId, async (req, res) => {
    try {
        const blog = await Blog.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            message: "Blog fetched successfully",
            blog
        });

    } catch (error) {
        console.error("Get single blog error:", error.message);
        return res.status(500).json({ message: "Server error" });
    }
});

// UPDATE BLOG - Owner only
router.put("/blogs/:id", authMiddleware, validateBlogId, async (req, res) => {
    try {
        const { title, content, category } = req.body;

        if (!title || !content || !category) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const updatedBlog = await Blog.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                title: title.trim(),
                content,
                category
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBlog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            message: "Blog updated successfully",
            blog: updatedBlog
        });

    } catch (error) {
        console.error("Update blog error:", error.message);
        return res.status(500).json({ message: "Server error" });
    }
});

// DELETE BLOG - Owner only
router.delete("/blogs/:id", authMiddleware, validateBlogId, async (req, res) => {
    try {
        const deletedBlog = await Blog.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!deletedBlog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        return res.status(200).json({
            message: "Blog deleted successfully"
        });

    } catch (error) {
        console.error("Delete blog error:", error.message);
        return res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
