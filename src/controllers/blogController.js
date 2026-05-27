const Blog = require('../models/BlogModel');

exports.getAll = async (req, res) => {
    const blogs = await Blog.find();
    res.json(blogs);
}

exports.getBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const blog = await Blog.findOne({ slug });

        if (!blog) {
            return res.status(404).json({
                message: "Không tìm thấy bài viết"
            });
        }

        return res.status(200).json(blog);
    } catch (err) {
        console.log("Can not get slug:", err);

        return res.status(500).json({
            message: "Lỗi server",
            error: err.message
        });
    }
}

exports.updateBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const body = req.body;
        const updatedBlog = await Blog.findOneAndUpdate(
            { slug: slug },
            body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBlog) {
            return res.status(404).json({ messages: 'Not Found' });
        }

        return res.status(200).json(updatedBlog);

    } catch (err) {
        console.log('Lỗi: ', err);

        return res.status(500).json({
            message: "Lỗi server",
            error: err.message
        })
    }
}

exports.addCommentBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const comment = req.body;
        const blog = await Blog.findOneAndUpdate(
            { slug: slug },
            {
                $push: {
                    comments: comment,
                }
            },
            { new: true, runValidators: true }
        );

        if (!blog) {
            return res.status(404).json({ message: "khong tim thay bai viet" });
        }

        res.status(200).json({ message: "them comment thanh cong" });
    } catch (err) {
        return res.status(500).json({ message: "Loi" + err });
    }
}

exports.createBlog = async (req, res) => {
    try {
        const blog = req.body;
        const newBlog = new Blog({
            slug: blog.slug,
            title: blog.title,
            content: blog.content,
        });

        await newBlog.save();

        res.status(200).json({ message: 'tao blog thanh cong' });
    } catch (err) {
        res.status(500).json({ message: 'Loi: ' + err });
    }
}