const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const ConnectDb = async function (next) {
  try {
    await mongoose.connect(process.env.URL).then(() => {
      console.log("App connect to database");
    });
  } catch (error) {
    console.log(error);
  }
};
module.exports = ConnectDb;
