const { default: mongoose } = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.mongoDB_uri);
    console.log("Server connected");
  } catch (error) {
    console.log("Error while connecting with database", error);
  }
};

module.exports = connectDb;
