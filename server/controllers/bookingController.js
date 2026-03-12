import Booking from "../models/Booking.js";
import Car from "../models/Car.js";


// !function to check availability of car for a given date
const checkAvailability = async (car, pickupDate, returnDate) => {
    const bookings = await Booking.find({
        car,
        // ! lte : less than
        pickupDate: { $lte: returnDate },
        // ! gte : greater than
        returnDate: { $gte: pickupDate }
    })
    return bookings.length === 0;
}

// ! API TO CHECK Availability of cars for the given Date and location
export const checkAvailabilityForCar = async (req, res) => {
    try {
        const { location, pickupDate, returnDate } = req.body;
        // !fetch all available cars for the given location
        const cars = await Car.find({ location, isAvailable: true });

        // !check availability of cars for the given date using promises
        const availableCarsPromises = cars.map(async (car) => {
            const isAvailable = await checkAvailability(car._id, pickupDate, returnDate);
            return { ...car._doc, isAvailable: isAvailable }
        })
        let availableCars = await Promise.all(availableCarsPromises);
        availableCars = availableCars.filter(car => car.isAvailable === true)

        res.json({ success: true, availableCars });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// ! API to create booking
// export const createBooking = async (req, res) => {
//     try {
//         const { _id } = req.user;
//         const { car, pickupDate, returnDate } = req.body;
//         const isAvailable = await checkAvailability(car, pickupDate, returnDate)
//         if (!isAvailable) {
//             res.json({ success: false, message: "Car is not available for the given date" })
//         }
//         // const carData = Car.findById(car);
//         const carData = await Car.findById(car);
//         // ! calculate price based on pickup date and return date
//         const picked = new Date(pickupDate);
//         const returned = new Date(returnDate);
//         const numOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24))
//         const price = carData.pricePerDay * numOfDays;
//         // ! create booking
//         await Booking.create({
//             car, owner: carData.owner, user: _id, pickupDate, returnDate, price
//         })
//         res.json({ success: true, message: "Booking created successfully" });
//     } catch (error) {
//         console.log(error.message);
//         res.json({ success: false, message: error.message })
//     }
// }

// ! API to get bookings of a user
export const createBooking = async (req, res) => {
  try {
    const { _id } = req.user;
    const { car, pickupDate, returnDate } = req.body;

    const isAvailable = await checkAvailability(car, pickupDate, returnDate);
    if (!isAvailable) {
      return res.json({
        success: false,
        message: "Car is not available for the given date",
      });
    }

    const carData = await Car.findById(car); // ✅ FIXED
    if (!carData) {
      return res.json({ success: false, message: "Car not found" });
    }

    // 🧮 Calculate number of days
    const picked = new Date(pickupDate);
    const returned = new Date(returnDate);
    const numOfDays = Math.ceil(
      (returned - picked) / (1000 * 60 * 60 * 24)
    );

    if (numOfDays <= 0) {
      return res.json({ success: false, message: "Invalid date range" });
    }

    // 🧾 Calculate total price
    const price = carData.pricePerDay * numOfDays;

    // ✅ Create booking
    await Booking.create({
      car,
      owner: carData.owner || req.user._id, // fallback
      user: _id,
      pickupDate,
      returnDate,
      price,
    });

    res.json({ success: true, message: "Booking created successfully" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};


export const getUserBookings = async (req, res) => {
    try {
        const {_id}=req.user;
        const bookings=await Booking.find({user:_id}).populate("car").sort({createdAt:-1});
        res.json({success:true,bookings});
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// !API to get owner bookings
export const getOwnerBookings = async (req, res) => {
    try {
        if(req.user.role !== "owner"){
            return res.json({success:false,message:"You are not authorized to perform this operation"});
        }
        const bookings = await Booking.find({owner:req.user._id}).populate('car user').select('-user.password').sort({createdAt:-1});
        res.json({success:true,bookings});
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// ! API to Change booking status
export const changeBookingStatus = async (req, res) => {
    try {
       const {_id}=req.user;
       const {bookingId,status}=req.body;
    //    const booking = await Booking.findById(req.bookingId);
        const booking = await Booking.findById(bookingId);

       if (booking.owner.toString() !== _id.toString()) {
            return res.json({ success: false, message: "You are not authorized to perform this operation" });
       }

       booking.status = status;
       await booking.save();
       res.json({ success: true, message: "Booking status changed successfully" });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}
