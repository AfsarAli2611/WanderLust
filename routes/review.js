const express = require("express");
const router = express.Router({mergeParams: true});  ///  create router object
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");


//// 8. review route 
//post route
router.post("/", isLoggedIn, validateReview ,wrapAsync(reviewController.createReview));



///// delete reviews route 
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;
