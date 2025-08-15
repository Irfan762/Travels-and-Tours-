const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js")
const ExpressError=require("../utils/ExpressError.js");
const {ListingSchema}=require("../schema.js");
const Listing = require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js")



const listingController=require("../controllers/listings.js")


const multer=require("multer");
const { storage } = require("../cloudConfig.js");
const upload=multer({storage});



router
.route("/")
.get(wrapAsync 
  (listingController.index)
)
.post(isLoggedIn, 
  

   upload.single('listing[image]'),
     validateListing,
   wrapAsync( listingController.createListing)
)



//New Route
router.get("/new",
  isLoggedIn, 
  listingController.renderNewForm
);


router
.route("/:id")
.get( 
   wrapAsync(listingController.showListing)
  )
.put(
//Update Route
  isLoggedIn,
  isOwner,
  upload.single('listing[image]'),
  validateListing, 
  wrapAsync(listingController.upadateLisiting)
)
.delete(
  //Delete Route
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.destroyListing ));



//Edit Route
router.get("/:id/edit",isLoggedIn,
  isOwner,
   wrapAsync(listingController.renderEditForm)
  );


//{id}--->goging to the show route



module.exports=router;