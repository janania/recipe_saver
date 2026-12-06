const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;


// Signup
router.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await User.findOne({
            where: { email }
        });

        if (existingUser) {
            return res.status(400).json({
                error: "Email already exists"
            });
        }


        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            email,
            password: hashedPassword
        });


        res.json({
            message: "User created successfully",
            userId: user.id
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


// Login
router.post("/login", async (req, res) => {
    try {

        const { email, password } = req.body;


        const user = await User.findOne({
            where: { email }
        });


        if (!user) {
            return res.status(400).json({
                error: "Invalid credentials"
            });
        }


        const validPassword = await bcrypt.compare(
            password,
            user.password
        );


        if (!validPassword) {
            return res.status(400).json({
                error: "Invalid credentials"
            });
        }


        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );


        res.json({
            token
        });


    } catch(error) {

        res.status(500).json({
            error: error.message
        });

    }
});

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            where: {
                email
            }
        });


        if (!user) {
            return res.status(400).json({
                error: "Invalid email or password"
            });
        }


        const validPassword = await bcrypt.compare(
            password,
            user.password
        );


        if (!validPassword) {
            return res.status(400).json({
                error: "Invalid email or password"
            });
        }


        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );


        res.json({
            message: "Login successful",
            token
        });


    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});

module.exports = router;