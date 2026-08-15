const mongoose = require('mongoose')
const { Schema, model } = mongoose


const listingSchema = new Schema({
    title: {type:String, required:true},
    rent: {type:String, required:true},
    securityDeposit: {type:String, required:true},
    utilities: {type:String, required:true},
    description1: {type:String, required:true},
    description2: {type:String, required:true},
    pets: {type:String, required:true},
    qualifications: {type:String, required:true},
    available:Boolean,
    // old: fixed 8-slot base64 photo fields, replaced by the Cloudinary-backed photos array below
    // selectedFile1: {type:String},
    // selectedFile2: {type:String},
    // selectedFile3: {type:String},
    // selectedFile4: {type:String},
    // selectedFile5: {type:String},
    // selectedFile6: {type:String},
    // selectedFile7: {type:String},
    // selectedFile8: {type:String},
    // testFiles: {type:Array},
    photos: [{
      url: {type:String, required:true},
      publicId: {type:String, required:true}, // Cloudinary's id for the asset, needed to destroy() it later since destroy can't work from the url alone
    }],

  },
  {timestamps:true
}
);


const Listing = model("Listing", listingSchema);

module.exports = Listing