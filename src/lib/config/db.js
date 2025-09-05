// lib/config/db.js
import mongoose from "mongoose";

export const ConnectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/hotel-travel");
        console.log("Connexion réussie à MongoDB");
    } catch (err) {
        console.error("Échec lors de la connexion à MongoDB", err);
    }
};


