const express = require("express")
const stream = require("stream")
const Listing = require("../../models/listing")
const cloudinary = require("../../config/cloudinary")

module.exports = {
    getAllListings,
    availableListing,
    countAvailable,
    getAvailableSummary,
    getAllSummary,
    newListing,
    deleteListing,
    updateListing,
    createListing,
    uploadPhoto,
    deletePhoto,
    //edit
    showListing
  };

// Uploads a photo buffer to Cloudinary. Wrapped in a Promise so the callback-based
// upload_stream API can be awaited like the rest of this file's async functions.
function uploadBufferToCloudinary(buffer) {
  return new Promise(function(resolve, reject) {
    const uploadStream = cloudinary.uploader.upload_stream({ folder: "salemcrown-listings" }, function(err, result) {
      if (err) {
        reject(err)
      } else {
        resolve(result)
      }
    })
    const readable = stream.Readable.from(buffer)
    readable.pipe(uploadStream)
  })
}

async function uploadPhoto(req, res) {
  try {
    if (!req.file) {
      res.status(400).json({ msg: "No photo file was sent" })
      return
    }
    const result = await uploadBufferToCloudinary(req.file.buffer)
    res.status(201).json({ url: result.secure_url, publicId: result.public_id })
  } catch (e) {
    console.error("Photo upload error:", e)
    res.status(400).json({ msg: e.message })
  }
}

async function deletePhoto(req, res) {
  try {
    const publicId = req.body.publicId
    if (!publicId) {
      res.status(400).json({ msg: "publicId is required" })
      return
    }
    await cloudinary.uploader.destroy(publicId)
    res.status(200).json({ publicId: publicId })
  } catch (e) {
    console.error("Photo delete error:", e)
    res.status(400).json({ msg: e.message })
  }
}

//INDUCES
//INDEX

async function getAllListings(req, res) {
  try{
    const listings = await Listing.find({})
    res.status(200).json(listings);
  }catch(e){
    res.status(400).json({ msg: e.message });
  }
}



async function availableListing(req, res) {
  try{
    console.log('Getting Available listings')
    const listings = await Listing.find({available: true})
    console.log('Got Available listings: ', listings)
    res.status(200).json(listings);
  }catch(e){
    res.status(400).json({ msg: e.message });
  }
}



async function countAvailable(req, res) {
    console.log('Counting Available listings')
  try{
    const count = await Listing.countDocuments({available: true})
    console.log(`Got ${count} Available listings`)
    res.status(200).json({count});
  }catch(e){
    res.status(400).json({ msg: e.message });
  }
}



async function getAvailableSummary(req, res) {
  try{
    console.log('Getting Summary of Available listings')
    // old: const listings = await Listing.find({available: true}).select('_id title rent selectedFile1 updatedAt available')
    const listings = await Listing.find({available: true}).select('_id title rent photos updatedAt available')
    console.log(`Got Available listings summary: ${listings}`)
    res.status(200).json(listings);
  }catch(e){
    res.status(400).json({ msg: e.message });
  }
}


async function getAllSummary(req, res) {
  try{
    console.log('Getting Summary of ALL listings')
    // old: .select('_id title rent selectedFile1 updatedAt available')
    const listings = await Listing.find({}).select('_id title rent photos updatedAt available')
    res.set('Cache-Control', 'no-store');
    res.status(200).json(listings);
  }catch(e){
    res.status(400).json({ msg: e.message });
  }
}



//NEW
async function newListing (req,res) {
  try{
    console.log("newListing", req)
    req.status(200)
  }catch(e){
    res.status(400).json({ msg: e.message });
  }
}
  

//DELETE
async function deleteListing(req,res){
  try {
    // console.log(req.body)
    // res.redirect("/principal")
    const deletedListing = await Listing.findByIdAndDelete(req.body._id)
    if (deletedListing && deletedListing.photos) {
      for (let i = 0; i < deletedListing.photos.length; i++) {
        await cloudinary.uploader.destroy(deletedListing.photos[i].publicId)
      }
    }
    res.status(200).json({...deletedListing, status: 201})

  } catch (error) {
    res.status(400).json({msg:error.message})
  }
}
//UPDATE
async function updateListing(req,res){
  try {
    console.log("Incoming Update body:", req.body);
    const listing = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!listing) return res.status(404).json({ msg: "Listing not found" });
    res.status(201).json({status: 201}); //
  } catch (e) {
    console.error("Edit error:", e);
    res.status(400).json({msg:e.message})
  }

}

//CREATE

async function createListing(req, res) {
  try {
    console.log("Incoming body:", req.body);
    const newListing = await Listing.create(req.body);
    console.log("Saved to DB:", newListing._id);
    res.status(201).json({...newListing, status: 201});  
    // res.status(400).json({ msg: "e.message" });

  } catch (e) {
    console.error("Create error:", e);
    console.log("Message: ", e.message)
    res.status(400).json({ msg: e.message });
  }
}

//EDIT

//SHOW
async function showListing(req, res) {
  try{
    res.set('Cache-Control', 'no-store');
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ msg: "Listing not found" });
    res.status(200).json(listing);
  }catch(e){
    res.status(400).json({ msg: e.message });
  }  
}









// router.get("/principal/listings/new", (req,res)=>{
//     res.send("woohooo")
// //     res.render("movies/New")
// // })

