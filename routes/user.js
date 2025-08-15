const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");

const  userControllers=require("../controllers/users.js")

router.route("/signup")
.get(
    userControllers.renderSignupform
)
.post( 
    wrapAsync(userControllers.signup)
);



router.route("/login")
.post(
    passport.authenticate("local",{
    failureRedirect:'login',
    failureFlash:true
}),
     userControllers.login
   

)
.get(
    userControllers.renderLoginForm
)





router.get("/logout",userControllers.logout)







module.exports = router;