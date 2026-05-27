const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema(
    {
        slug: {
            type: String,
            trim: true,
            required: true,
            unique: true
        },
        title: {
            type: String,
            trim: true,
            required: true,
        },
        content: {
            type: String,
            requied: true
        },
        comments: [
            {
                username: {
                    type: String,
                    required: true,
                    unique: true
                },
                comment: {
                    type: String,
                    required: true,
                    unique: true
                },
                createdAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Blog', BlogSchema);