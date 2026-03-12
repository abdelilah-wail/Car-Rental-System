import mongoose from "mongoose";

const connectDB = async (uri) => {
  try {
    //? ki t3od cnx kayna nkharjo had msg
    mongoose.connection.on('connected', () => console.log('database connected'));
    //! connect to database
    await mongoose.connect(`${uri}/car-rental`);
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};

export default connectDB;
