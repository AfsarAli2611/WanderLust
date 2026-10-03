const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;


const userSchema = new Schema({  /// why only emial feild include because 
    email: {
        type: String,
        required: true,
    }  
});

userSchema.plugin(passportLocalMongoose); /// plugin => A reusable piece of code  meand hrr ek nye user ke liye uska email jrur puchega and passport-local-mongoose automatically username and password add kr dega 

module.exports = mongoose.model("User", userSchema);
