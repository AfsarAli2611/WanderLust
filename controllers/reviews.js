const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

module.exports.createReview = async(req, res) => {
    let { id } = req.params;
    console.log(id);
    let listing = await Listing.findById(id);

    /// insert value of review using review models
    let newReview = new Review(req.body.review);  /// jo hmne form bnaya hai review ke  uske review me jo aaya tha  vo yha access kr lenge
    newReview.author = req.user._id;  //// review ke andr author ka name add krayenge 

    /// then ush review ko listing ke reviews feild me push kr denge 
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save(); //// jab bhi purani listing me kuch change krte hai to use dubara save krate hai 
    
    req.flash("success", "New Review Created!");
    // console.log("new review saved");
    // res.send("new review saved");
    res.redirect(`/listings/${listing._id}`);
};


module.exports.destroyReview = async(req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});   //2. a)=>  so hum yha Review delete krke Listing update krna chahte hai,
                                                                         //   b)=>  means update krne ke liye hme kya krna hoga Listing ke andr jo reviews array/feild hai  ush id ko Listing me se delete krna hoga so ye kaam krne ke liye ->
                                                                         //   c) => hum mongoose ka ek specail operator use krte hai whose name is mongoose pull operator

    await Review.findByIdAndDelete(reviewId);  //1. hmne Review route se to Review ko delte kr diya but hme Listing route se bhi delete krna hai 
    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${id}`);
};