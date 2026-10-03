const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');


//// after require we configure the things
cloudinary.config({  //// so yha hum apne backend ko apne cloundinary account ke sath add kr rhe hai to hme .env files ke credentials ki need hogi 
    cloud_name: process.env.CLOUD_NAME,    ///// this cloud_name, api_key, api_secret are by default name we choosed
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});


////// this part copy from npm multer-storage-clodinary package
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "wanderlust_DEV",
    allowedFormat: ["png", "jpg", "jpeg", "webp"], // supports promises as well
  },
});


//// after storage setup cloudConfig.js file exports 2 things
module.exports = {   //// this exports things use in listing.js(route)
    cloudinary,
    storage
}