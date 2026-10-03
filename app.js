if(process.env.NODE_ENV != "production") {
    require('dotenv').config();
};

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");
const Review = require("./models/review.js");

const session = require("express-session");
const { createWebCryptoAdapter, MongoStore } = require("connect-mongo");
const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy  = require("passport-local");
const User = require("./models/user.js");

///// require the router
const listingRouter = require("./routes/listing.js");  /// after the middleware we use this routes 
const reviewRouter  = require("./routes/review.js");
const userRouter = require("./routes/user.js");


const dbUrl = process.env.ATLASDB_URL;

main().then((res) => {
    console.log("connected to DB");
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "public")));


////// connect-mongo middleware
const store = MongoStore.create({
        mongoUrl: dbUrl,
        cryptoAdapter: createWebCryptoAdapter({
            secret: process.env.SECRET,
        }),
        touchAfter: 24 * 3600,    //// this is a expiry time of session 
});

store.on("error", () => {   ///// if error comes in store session info in ATLAS DB
    console.log("ERROR in MONGO SESSION STORE", err);
})

///// session middleware 
const sessionOptions = {
    store: store,   
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,   ///// Date.now store date in the form of millisecode
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,  /// this is generally for security purposes like cross scripting attacks se prevent krane ke liye 
    },
};


app.use(session(sessionOptions));
app.use(flash()); 

//////passport middleware /////////////////
app.use(passport.initialize());
app.use(passport.session());  //// A web application needs to ability to identify users as they browse form page to page. This series of requests and response, each associated with the same user, is know as a session.
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


///// creating middleware for flash
app.use((req, res, next) => {
    res.locals.success = req.flash("success"); 
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;  /// req.user means store all info about user which save by session & passport
    next();
});

///// adding middleware of the router 
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.all("/*splat", (req, res, next) => {
    next(new ExpressError(404, "page not found!"));
});

///// Error handling middleware ////////
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).render("listings/error.ejs", { err });
});

app.listen(8080, (req, res) => {
    console.log(`server is listening on port 8080`);
});



