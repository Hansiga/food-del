import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://hansiga:Hansi%4021@cluster0.hfxbu.mongodb.net/food-del"
    );
    console.log("DB Connected");
  } catch (err) {
    console.error("DB Connection Error:", err);
  }
};
