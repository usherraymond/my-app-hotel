const mongoose = require("mongoose");

export const ConnectDB = mongoose.connect("mongodb://localhost:27017/hotel-travel");

ConnectDB.then(()=>{
    console.log("connection réussi à mongodb");
})
.catch(err =>{
    console.error("échec lors de la connection à mongodb",err);
})

