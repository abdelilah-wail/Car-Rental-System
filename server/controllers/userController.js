import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Car from "../models/Car.js";


// ! function to generate token
const generateToken = (userId)=>{
    const payload = userId;
    return jwt.sign(payload , process.env.JWT_SECRET);
}

export const registerUser = async (req, res) => {
    try {
        //! get data from request
        const { name, email, password } = req.body;
        //! check if all the fields are filled and password is at least 8 characters
        if (!name || !email || !password || password.length < 8) {
            return res.json({ success: false, message: 'Please fill all the fields' });
        }
        //! check if the email already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.json({ success: false, message: 'User already exists' });
        }
        //! encrypt the password
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({name , email ,password: hashedPassword});
        //! generate token
        //! remarque : user_id diro mango lay user tzido jdid automatic like this {
        // !  _id: new ObjectId("670b1a8c1f9a9b14a42c8a2e"),
        //  ! name: "Wail",
        //  ! email: "example@gmail.com",
        //  ! password: "$2b$10$hashedPassword...",
        //  ! __v: 0
        // !}
        const token = generateToken(user._id.toString());
        res.json({success: true , token  });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message:'hello from catch in register'+ error.message });
    }
}

// !LOGIN USER
export const loginUser = async (req, res) => {
    try {
        //! get data from request
        const {  email, password } = req.body;
        //! search if the user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'User not found' });
        }
        //! see if the password matches
        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
           return res.json({ success: false, message: 'invalid Credentials' });
        }
        const token = generateToken(user._id.toString());
        res.json({success: true , token  });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}


// ! GET USER DATA using token(JWT)
export const getUserData = async (req, res) => {
    try {
        const {user} = req;
        res.json({success:true,user});
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }

}

// ! get all cars for the front END

export const getCars = async (req, res) => {
    try {
        const cars = await Car.find({isAvailable:true});
        res.json({success:true,cars});
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }

}
