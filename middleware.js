const Listing = require("./models/listing.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema } = require("./schema.js");
const Review = require("./models/review.js");
const { reviewSchema } = require("./schema.js");

module.exports.isLoggedIn = (req, res, next) => {
    // console.log(req.user);
    // console.log(req);
    if(!req.isAuthenticated()) {
        /// so if user isn't logged in -> redirectUrl -save
        req.session.redirectUrl = req.originalUrl; // session object having store session related all info 
        /// what flow 

        req.flash("error", "you must be logged in to create listing!");
        return res.redirect("/login");
    }
    next(); /// if user login hai to next pr call chali jayegi 
} 

////// creating another middleware of redirectUrl 
module.exports.saveRedirectUrl = (req, res, next) => {
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async(req, res, next) => {  //// isOwner work is jo bhi current listing hai kya vo  uska owner hai

    let {id} = req.params;
    let listing = await Listing.findById(id);
        if (!listing.owner.equals(res.locals.currUser._id)) {
            req.flash("error", "you are not the owner of this listing");
            return res.redirect(`/listings/${id}`);
        }
        next();
}; 


////// defining schema for listing validation => middleware
module.exports.validateListing = (req, res, next) => {
    //// schema validation
    let { error } = listingSchema.validate(req.body);  /// yha req.body ko send krne ka matlab hai ki jo hmne listing schema create kiya hai joi ke andr uske andr hum check kr rhe hai jo bhi schema ke andr conditions / constraints define ki hai kya req.body  un sari condition ko satisfy kr rhi hai kya req.body un conditons ke hisab se validate ho pa rhi hai
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}

/// defining review validation Middleware 
module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if(error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}


/// defining review validation Middleware 
module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if(error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}


////// defining middleware for the review -> koy kisi ka review delete na kr sake sirf author/ owner ki kr payega 
module.exports.isReviewAuthor = async(req, res, next) => {  //// isOwner work is jo bhi current listing hai kya vo  uska owner hai

    let {id, reviewId} = req.params;
    let review = await Review.findById(reviewId);
        if (!review.author.equals(res.locals.currUser._id)) {
            req.flash("error", "you are not author of this review");
            return res.redirect(`/listings/${id}`);
        }
        next();
}; 
