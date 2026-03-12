import "dotenv/config";
import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";

// ! Initialize Express APP
const app = express();

// !connect to database
await connectDB(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ! Middleware
app.use(cors());
app.use(express.json());

// ! Routes
app.get('/',(req,res)=> res.send('Server is running!'));
app.use('/api/user',userRouter);
app.use('/api/owner',ownerRouter);
app.use('/api/bookings',bookingRouter);

const PORT =process.env.PORT || 3000;
app.listen(PORT,()=> console.log(`Server is running on port ${PORT}`));
