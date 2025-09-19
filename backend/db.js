import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config();
const mongouri = process.env.MONGO_URI;

const connectdb = async () => {
  await mongoose
    .connect(mongouri, { useNewUrlParser: true})
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log(err));
};

export default connectdb;
