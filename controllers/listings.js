const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;

const geocodingClient = mbxGeocoding({ accessToken: mapToken });

///// for 1. index route
module.exports.index = (async (req, res) => {
    const allListings = await Listing.find({}); //// sara data aa rha hai show in terminal bas ab is data ko hum ejs file me store kara denge
    res.render("listings/index.ejs", { allListings });
});


//// 3. New Route
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
}

//// 2. Show route 
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({ path: "reviews", populate: { path: "author" }, }).populate("owner");  //// this populate use for reviews bcz reviews add krte time data store na hokar id store hoti hai isliye data add ho to isliye ye method use hoga 
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    // console.log(listing);
    res.render("listings/show.ejs", { listing });
};


//// 4. Create Route
module.exports.createListing = async (req, res, next) => { //// ye async type ka function hone vala hai kyuki isme hum db me change krne vale hai
    let response = await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1,
    })
    .send();

    let url = req.file.path;   ////// req.file me phle url extract krenge then filename extract krenge
    let filename = req.file.filename;
    // console.log(url, "..", filename);

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;  ///we know ki request object me passport by default user related info store krata hai store in the req.user ke andr

    newListing.image = { url, filename };  /// new listing save hone se phle hum url & filename ko save kra lenge

    newListing.geometry = response.body.features[0].geometry;  //// hmare cordinates response ki body ke features me hide ho rkhe hai
    
    let savedListing = await newListing.save();
    console.log(savedListing);
    
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");

};



//// 5. Edit Route
module.exports.renderEditForm = async (req, res) => {  // jese hi request is url pr aayegi sbse phle id se db(listing) nikal lenge
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;  //// copy of image url
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");

    res.render("listings/edit.ejs", { listing, originalImageUrl });
};



//// 6. Update Route
module.exports.updateListing = async (req, res) => {
    const { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });  ///////// req.body.listing ye JS ki object hai jiske andr sare ke sare parameter hai deconstruct krke un parameter ko individual values me convert krenge jisko hum nyi updated value me pass kr denge

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();
    }


    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);  //// this is redirect at show route

};


//// 7. delete route
module.exports.destroyListing = async (req, res) => {
    const { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};





