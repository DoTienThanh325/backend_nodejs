const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/UserModel')

exports.findAll = async (req, res) => {
    const users = await User.find();
    res.json(users);
}

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(404).json({ message: "Ko tim thay user" });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({ message: "tai khoan hoac mat khau khong hop le" });
        }

        const token = jwt.sign(
            {
                id: user._id,
                username: user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1h",
            }
        )

        return res.status(200).json({
            message: "Dang nhap thanh cong",
            token,
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (err) {
        return res.status(500).json({ message: "Loi backend" });
    }
}

exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;
        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.status(400).json({ message: "ten tai khoan da dc su dung" });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            password: hashPassword,
        })

        await user.save();

        return res.status(200).json({ message: "tao tai khoan thanh cong" });
    } catch (err) {
        return res.status(500).json({ message: "Loi backend " + err });
    }
}