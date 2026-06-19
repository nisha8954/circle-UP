const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://vansh4102003_db_user:Badjaat014@cluster0.wueh6s6.mongodb.net/?appName=Cluster0"
    );
    console.log("Connected to DB");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
