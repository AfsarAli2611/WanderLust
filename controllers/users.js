const User = require("../models/user.js");


module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

module.exports.signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ username, email }); /// insert into User models

        /// ab is new user ko register krane ke liye register krane ke liye 
        let registeredUser = await User.register(newUser, password); 
        // console.log(registeredUser);

        ////////// yha user registered user bann gya means DB me store ho gya hai so jese hi DB me store ho jaye automatic login ho jaye
        req.login(registeredUser, (err) => {
            if(err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        });
    } catch(err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }    
};


module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};


module.exports.login = async(req,res) => {    /// passport.authenticate() => Passport provides an authenticate() function, which is used as route middleware to authenticate requests.
    let { username, password} = req.body;
    /// ab jo user ko authenticate krne ka kaam hai, authenticate krna means login ke liye ye identify krna ki user pahle se hi hmare DB me tha ya nhi vo vala kaam hmare liye "passport" krega so passport vo kaam as a middleware krta hai
    req.flash("success", "Welcome to Wanderlust!");
    // res.redirect("/listings");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};


module.exports.logout = (req, res, next) => {
    req.logout((err) => { // or ye req.logout() apne app me ke callback/parameter lete hai , callback means jese hi logout hona chahiye to kya kaam krna chaiye
        if(err) {
            return next(err);
        }
        req.flash("success", "you are logged out!");
        res.redirect("/listings");
    }); 
};