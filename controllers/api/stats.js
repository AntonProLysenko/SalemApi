const { isIP } = require("node:net");
const Stat = require("../../models/stat");

const VISITOR_STATS_ID = "65ce67076d2f7f56c1057959";

module.exports = {
  indexStats,
  addStat,
  removeStat,
  wakeUp
};

function locationName(value) {
  return typeof value === "string" ? value.trim().slice(0, 120) : "";
}

async function addStat(req, res) {
  const entry = Array.isArray(req.body) ? req.body[1] : null;
  const ip = typeof entry?.ip === "string" ? entry.ip.trim() : "";
  const { year, month, day } = entry ?? {};
  if (!isIP(ip) ||
      !Number.isInteger(year) || year < 1 || year > 9999 ||
      !Number.isInteger(month) || month < 1 || month > 12 ||
      !Number.isInteger(day) || day < 1 || day > 31) {
    return res.status(400).json({ msg: "A valid visitor IP and date are required." });
  }

  const visit = { month, day, year, ip, city: locationName(entry.city) || "hidden" };
  const state = locationName(entry.state);
  if (state) visit.state = state;
  const row = [1, visit];
  if (req.user || ip === "216.196.160.27") return res.status(200).json(row);

  // Each legacy row is an array containing the visit object.
  const sameDayVisit = {
    ip,
    year: { $in: [year, String(year)] },
    month: { $in: [month, String(month)] },
    day: { $in: [day, String(day)] },
  };

  try {
    await Stat.updateOne({
      _id: VISITOR_STATS_ID,
      visitors: { $not: { $elemMatch: { $elemMatch: sameDayVisit } } },
    }, { $push: { visitors: row } });
    return res.status(200).json(row);
  } catch (error) {
    console.error("Could not record visitor analytics.", error.name);
    return res.status(500).json({ msg: "Could not record the visit." });
  }
}


async function removeStat(req,res){
  try {
    // await Stat.create(req.body)
    await Stat.findOneAndUpdate({
      _id: "65ce67076d2f7f56c1057959"
      // _id: "65d4cbf67ee317d5ff4a7b1b"
    },{
      $pop:{
        visitors: 1
      }
    })
    console.log("On your Back -1");
  } catch (error) {
    res.status(400).json({msg:error.message})
  }
}

async function indexStats(req, res) {
  res.set("Cache-Control", "private, no-store");
  try {
    const stats = await Stat.findById(VISITOR_STATS_ID);
    res.status(200).json(stats);    
  } catch (error) {    
    res.status(400).json({ msg: error.message }); 
  }
}


// Getting earlier created input to send fake request from back end to DB to wake up both
async function wakeUp(req, res){
  try {
    const responce = await Stat.findOne({"_id":"66a69c566c7fbba83cef44cb"})
    res.status(200).json(responce); 
    console.log(responce.responce)
    
  } catch (error) {
    res.status(400).json({ msg: error.message }); 
  }
}


// async function updateStats(req,res){
//   await Stat.findOneAndUpdate()
// }

