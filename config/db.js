const mongoose = require("mongoose");

const connectDB = async () => {
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tienda";
    try {
        await mongoose.connect(uri);
        console.log("Base de datos conectada");
    } catch (error) {
        console.error("Error al conectar la BD", error);
    }
};

module.exports = connectDB;