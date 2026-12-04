const express=require("express");
const User = require("../models/user");
const { requireAdmin } = require("../middleware/adminAuth");
const { hashPassword, verifyPassword } = require("../utils/password");
const userRouter=express.Router();

function publicUser(user) {
    return {
        _id: user._id,
        name: user.name,
        img: user.img,
        age: user.age,
        email: user.email,
        isAdmin: user.isAdmin,
    };
}

userRouter.post("/register", async(req, res)=>{
    const { name, email, password } = req.body || {};
    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !email.trim() ||
        typeof password !== "string" ||
        password.length < 8
    ) {
        return res.status(400).send({ message: "Nom, email et mot de passe (8 caractères minimum) requis." });
    }

    try {
        const user = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            passwordHash: await hashPassword(password),
            isAdmin: false,
        });
        return res.status(201).send({ user: publicUser(user), message: "Compte créé." });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).send({ message: "Un compte utilise déjà cet email." });
        }
        console.error("User registration failed:", error);
        return res.status(500).send({ message: "Impossible de créer le compte." });
    }
});

userRouter.post("/login", async(req, res)=>{
    const { email, password } = req.body || {};
    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).send({ message: "Email et mot de passe requis." });
    }

    try {
        const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
        if (!user || !(await verifyPassword(password, user.passwordHash))) {
            return res.status(401).send({ message: "Email ou mot de passe incorrect." });
        }
        return res.send({ user: publicUser(user), message: "Connexion réussie." });
    } catch (error) {
        console.error("User login failed:", error);
        return res.status(500).send({ message: "Impossible de se connecter." });
    }
});

userRouter.post("/add", requireAdmin, async(req, res)=>{
    try {
        const { name, img, age, email, isAdmin } = req.body || {};
        const result = await User.create({ name, img, age, email, isAdmin: Boolean(isAdmin) });
        return res.status(201).send({ user: publicUser(result), msg:"user is added" });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).send({ message: "Un compte utilise déjà cet email." });
        }
        console.error("Admin user creation failed:", error);
        return res.status(500).send({ message: "Impossible d’ajouter l’utilisateur." });
    }
});

userRouter.get("/", requireAdmin, async(req, res)=>{
    try {
        const users = await User.find().select("-passwordHash");
        return res.send({ users, msg:"all users" });
    } catch (error) {
        console.error("User list failed:", error);
        return res.status(500).send({ message: "Impossible de charger les utilisateurs." });
    }
});

userRouter.get("/:id", requireAdmin, async(req, res)=>{
    try {
        const user = await User.findById(req.params.id).select("-passwordHash");
        if (!user) return res.status(404).send({ message: "Utilisateur introuvable." });
        return res.send({ user, msg:"one user" });
    } catch (error) {
        console.error("User lookup failed:", error);
        return res.status(400).send({ message: "Identifiant utilisateur invalide." });
    }
});

userRouter.delete("/:id", requireAdmin, async(req, res)=>{
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).send({ message: "Utilisateur introuvable." });
        return res.send({ msg:"user is deleted" });
    } catch (error) {
        console.error("User deletion failed:", error);
        return res.status(400).send({ message: "Impossible de supprimer l’utilisateur." });
    }
});

userRouter.put("/:id", requireAdmin, async(req, res)=>{
    try {
        const { name, img, age, email, isAdmin } = req.body || {};
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { $set: { name, img, age, email, isAdmin: Boolean(isAdmin) } },
            { new: true, runValidators: true }
        ).select("-passwordHash");
        if (!user) return res.status(404).send({ message: "Utilisateur introuvable." });
        return res.send({ user, msg:"user is updated" });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).send({ message: "Un compte utilise déjà cet email." });
        }
        console.error("User update failed:", error);
        return res.status(400).send({ message: "Impossible de modifier l’utilisateur." });
    }
});

module.exports=userRouter;
