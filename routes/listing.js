const express = require("express");
const router = express.Router(); ///// create router object 
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing } = require("../middleware.js");


/////// MVC ////////
const listingController = require("../controllers/listings.js");

////// for handling multiarform-data
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });



///////////// combine same router path by using router.route()////////////
router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn, upload.single('listing[image]'), validateListing,  wrapAsync(listingController.createListing))

    // .post( upload.single('listing[image][url]'), (req, res) => {
    //     res.send(req.file);
    // });


/////////3. New Route...................   /// why this write at here becase jo show route me id hai vo new route ke new ko id smjh kar find kr rha hai
router.get("/new", isLoggedIn, listingController.renderNewForm );



////// 5. update route
router
    .route("/:id")
    .get( wrapAsync(listingController.showListing))
    .put( isLoggedIn, isOwner, upload.single('listing[image]'), validateListing,  wrapAsync(listingController.updateListing))
    .delete( isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

//////////////////////////////// THIS IS ALL LISTING ROUTES//////////////////////////////////
//// 1.Index Route ...........
// router.get("/", wrapAsync(listingController.index));




///////2.  Show Route .............
// router.get("/:id", wrapAsync(listingController.showListing));


/////4. Create Route.............
// router.post("/", isLoggedIn, validateListing, wrapAsync(listingController.createListing));


///// 5. Edit Route ............
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));


////// 6. Update Route .........
// router.put("/:id", isLoggedIn, isOwner, validateListing, wrapAsync(listingController.updateListing));


///// 7. Delete Route..............
// router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

module.exports = router;