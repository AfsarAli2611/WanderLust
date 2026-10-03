const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const User = require("./user.js");

// Create Schema
const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },

    description: {
        type: String,
    },

    image: {
        url: String,
        filename: String,
    },

    price: {
        type: Number,
    },

    location: {
        type: String,
    },

    country: {
        type: String,
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {    //// this owner refers   user.js(models) schema
        type: Schema.Types.ObjectId,
        ref: "User"
    },
  geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
});

///// define post middleware 
listingSchema.post("findOneAndDelete", async(listing) => {
    if(listing) {  // ye delte tabhi hoga jb koy listing delte hui hai 
        await Review.deleteMany({_id : {$in: listing.reviews}});   // reviews Review vale db se tabhi delete hongi jb _id listing.reviews ki id ka part hongi  
    }
});

// Create Model
const Listing = mongoose.model("Listing", listingSchema);

// Export Modelc
module.exports = Listing;



// filename: {
//             type: String,
//             default: "listingimage",
//         },

//         url: {
//             type: String,
//             default: "https://images.unsplash.com/photo-1509233725247-49e657c54213?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=matthew-brodeur-DH_u2aV3nGM-unsplash.jpg",
//             set: (v) =>v === ""? "https://images.unsplash.com/photo-1509233725247-49e657c54213?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=matthew-brodeur-DH_u2aV3nGM-unsplash.jpg": v,
//         },



// const mongoose = require("mongoose");
// const Schema =  mongoose.Schema; //// hme baar baar schema likhna na pde


// ///// create Schema ......
// const listingSchema = new Schema({
//     title: {
//         type: String,
//         required: true,
//     },
//     description: {
//         type: String,
//     },
//     image: {
//         type: String,
//         default: "https://images.unsplash.com/photo-1509233725247-49e657c54213?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=matthew-brodeur-DH_u2aV3nGM-unsplash.jpg",
//         set: (v) => v === ""? "https://images.unsplash.com/photo-1509233725247-49e657c54213?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=matthew-brodeur-DH_u2aV3nGM-unsplash.jpg" : v,
//     },
//     price: {
//         type: Number,
//     },
//     location: {
//         type: String,
//     },
//     country: {
//         type: String,
//     },
// });

// //// create model.....
// const Listing = mongoose.model("Listing", listingSchema);

// // this model will be export....
// module.exports = Listing;