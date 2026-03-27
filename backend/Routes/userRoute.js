const express = require("express");
const User = require("../Models/User");

const route = express.Router();
route.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.json({
                failed: "Email and Password required"
            });
        }

        const user = await User.findOne({ email, password });

        if (user) {
            res.cookie("user", user.email);

            return res.json({
                success: "Login Successful",
                user: user.email
            });
        }

        return res.json({
            failed: "Login Failed"
        });

    } catch (err) {
        return res.json({
            error: err.message
        });
    }
});

route.post("/register", async (req, res) => {
    try {
        const data = req.body;

        if (!data.name || !data.email || !data.password) {
            return res.json({
                failed: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email: data.email });

        if (existingUser) {
            return res.json({
                failed: "Email already exists"
            });
        }

        await User.create({
            name: data.name,
            email: data.email,
            password: data.password
        });

        return res.json({
            success: "Registration Successful"
        });

    } catch (err) {
        return res.json({
            error: err.message
        });
    }
});
route.get("/profile", async (req, res) => {
    console.log(req);
    
    try {
        const data = await User.findOne({ email: req.query.email });

        if (!data) {
            return res.json({
                failed: "User not found"
            });
        }

        return res.json({
            data: data
        });

    } catch (err) {
        return res.json({
            error: err.message
        });
    }
});
route.get("/logout", (req, res) => {
    res.clearCookie("user");

    return res.json({
        success: "Logout Successful"
    });
});


module.exports = route;
