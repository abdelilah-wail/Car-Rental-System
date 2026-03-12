import User from "../models/User.js";
import fs from "fs";
import { getImageKit } from "../configs/imageKit.js";
const imageKit = getImageKit();
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";
import mongoose from "mongoose";

// ! change role to owner
export const changeRoleToOwner = async (req, res) => {
    try {
        const { _id } = req.user;
        await User.findByIdAndUpdate(_id, { role: 'owner' });
        res.json({ success: true, message: 'Now you can list car' });
    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });
    }
}

// //!API To Add car
// export const addCar = async (req, res) => {
//     try {
//         const { _id } = req.user;
//         let car = JSON.parse(req.body.carData);
//         const imageFile = req.file;
//         // ! upload image to image kit
//         const fileBuffer = fs.readFileSync(imageFile.path);
//         const response = await imageKit.upload({
//             file: fileBuffer,
//             fileName: imageFile.originalname,
//             folder: '/cars',
//         })

//         // ! optimization through imagekit url transformation
//         var optimizedImageUrl = imageKit.url({
//             path: response.filePath,
//             transformation: [
//                 { width: '1280' }, //! width resize
//                 { quality: 'auto' },  // ! Auto quality
//                 { format: 'webp' }, // ! convert to modern format
//             ]
//         });

//         const image = optimizedImageUrl;
//         await Car.create({ ...car, owner: _id, image });
//         res.json({ success: true, message: 'Car added successfully' });

//     } catch (error) {
//         console.log(error.message);
//         return res.json({ success: false, message: error.message });
//     }
// }
export const addCar = async (req, res) => {
  try {
    const { _id, role } = req.user;

    if (role !== "owner") {
      return res.json({ success: false, message: "Only owners can add cars" });
    }

    if (!_id) {
      return res.json({ success: false, message: "User ID not found in request" });
    }

    let carData = JSON.parse(req.body.carData);
    const imageFile = req.file;
    if (!imageFile) {
      return res.json({ success: false, message: "Image is required" });
    }

    // Upload image to imageKit
    const fileBuffer = fs.readFileSync(imageFile.path);
    const uploadResponse = await imageKit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/cars",
    });

    const optimizedImageUrl = imageKit.url({
      path: uploadResponse.filePath,
      transformation: [
        { width: "1280" },
        { quality: "auto" },
        { format: "webp" },
      ],
    });

    const newCar = await Car.create({
      ...carData,
      owner: _id, // ✅ ensure owner is set
      image: optimizedImageUrl,
    });

    res.json({ success: true, message: "Car added successfully", car: newCar });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};


//!API To List Owner Cars
export const getOwnerCars = async (req, res) => {
    try {
        const { _id } = req.user;
        const cars = await Car.find({ owner: _id });
        res.json({ success: true, cars });
    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });
    }
}

// ! API TO Toggle Car Availability
export const toggleCarAvailability = async (req, res) => {
    try {
        const { _id } = req.user;
        const { carId } = req.body;
        const car = await Car.findById(carId);

        // ! check if car belong to user
        if (car.owner.toString() !== _id.toString()) {
            return res.json({ success: false, message: 'You are not the owner of this car' });
        }

        car.isAvailable = !car.isAvailable;
        await car.save();
        res.json({ success: true, message: 'Car availability toggled successfully' });
    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });
    }
}

// ! API TO Delete a Car
export const deleteCar = async (req, res) => {
    try {
        const { _id } = req.user;
        const { carId } = req.body;
        const car = await Car.findById(carId);

        // ! check if car belong to user
        if (car.owner.toString() !== _id.toString()) {
            return res.json({ success: false, message: 'You are not the owner of this car' });
        }

        car.owner = null;
        car.isAvailable = false;
        await car.save();
        res.json({ success: true, message: 'Car removed successfully' });
    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });
    }
}

// // ! API TO get Dashboard Data
// export const getDashboardData = async (req, res) => {
//     try {
//         const { _id , role} = req.user;

//         if(role !== 'owner'){
//             return res.json({ success: false, message: 'You are not authorized to access this route' });
//         }

//         const cars = await Car.find({ owner: _id });
//         const bookings = (await Booking.find({ owner: _id }).populate('car')).sort({createdAt:-1});
//         const pendingBookings = Booking.find({owner:_id,status:"pending"});
//         const completedBookings = Booking.find({owner:_id,status:"confirmed"});

//         // ! calculate monthly revenue from bookings where status is confirmed

//         const monthlyRevenue = bookings.slice().filter(booking => booking.status === 'confirmed').reduce((acc,booking)=> acc + booking.price,0);

//         const dashboardData={
//             totalCars:cars.length,
//             totalBookings:bookings.length,
//             pendingBookings:pendingBookings.length,
//             completedBookings:completedBookings.length,
//             recentBookings:bookings.slice(0,3),
//             monthlyRevenue:monthlyRevenue
//         }
//         res.json({success:true,dashboardData});
//     } catch (error) {
//         console.log(error.message);
//         return res.json({ success: false, message: error.message });
//     }
// }


export const getDashboardData = async (req, res) => {
  try {
    const { _id, role } = req.user;

    if (role !== "owner") {
      return res.json({
        success: false,
        message: "You are not authorized to access this route",
      });
    }

    const ownerId = new mongoose.Types.ObjectId(_id);

    // 🟩 Get all cars for this owner
    const cars = await Car.find({ owner: ownerId });

    // 🟩 Get all bookings that belong to this owner
    const bookings = await Booking.find({ owner: ownerId })
      .populate("car")
      .sort({ createdAt: -1 });

    // 🟩 Get pending and confirmed bookings
    const pendingBookings = await Booking.find({
      owner: ownerId,
      status: "pending",
    });

    const completedBookings = await Booking.find({
      owner: ownerId,
      status: "confirmed",
    });

    // 🟩 Calculate monthly revenue (only confirmed bookings)
    const monthlyRevenue = bookings
      .filter((b) => b.status === "confirmed")
      .reduce((acc, b) => acc + b.price, 0);

    const dashboardData = {
      totalCars: cars.length,
      totalBookings: bookings.length,
      pendingBookings: pendingBookings.length,
      completedBookings: completedBookings.length,
      recentBookings: bookings.slice(0, 3),
      monthlyRevenue,
    };

    return res.json({ success: true, dashboardData });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};



// ! API to update user image

export const updateUserImage = async (req, res) => {
    try {
        const { _id } = req.user;
        const imageFile = req.file;

        // ! upload image to image kit
        const fileBuffer = fs.readFileSync(imageFile.path);
        const response = await imageKit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/users',
        })

        // ! optimization through imagekit url transformation
        var optimizedImageUrl = imageKit.url({
            path: response.filePath,
            transformation: [
                { width: '400' }, //! width resize
                { quality: 'auto' },  // ! Auto quality
                { format: 'webp' }, // ! convert to modern format
            ]
        });

        const image = optimizedImageUrl;

        await User.findByIdAndUpdate(_id, { image });
        res.json({ success: true, message: "Image updated successfully" });
    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });
    }
}
