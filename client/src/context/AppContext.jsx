
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const navigate = useNavigate();
    const currency = import.meta.env.VITE_CURRENCY;
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [isOwner, setIsOwner] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [pickupDate, setPickupDate] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [cars, setCars] = useState([]);

    // ✅ Safe fetchUser — ignores 401 silently
    const fetchUser = async () => {
        try {
            const { data } = await axios.get("/api/user/data");
            if (data.success) {
                setUser(data.user);
                setIsOwner(data.user.role === "owner");
            }
        } catch (error) {
            if (error.response?.status !== 401) {
                toast.error(error.message);
            }
        }
    };

    const fetchCars = async () => {
        try {
            const { data } = await axios.get("/api/user/cars");
            if (data.success) {
                setCars(data.cars);
            }
        } catch (error) {
            if (error.response?.status !== 401) {
                toast.error(error.message);
            }
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
        setIsOwner(false);
        delete axios.defaults.headers.common["Authorization"];
        toast.success("You have been logged out successfully");
    };

    //   useEffect(() => {
    //     const storedToken = localStorage.getItem("token");
    //     if (storedToken) {
    //       setToken(storedToken);
    //     }
    //     fetchCars();
    //   }, []);


    // useEffect(() => {
    //     if (token) {
    //         axios.defaults.headers.common["Authorization"] = `${token}`;
    //         fetchUser();
    //     } else {
    //         // ✅ Ensure no leftover auth headers
    //         delete axios.defaults.headers.common["Authorization"];
    //     }
    // }, [token]);

    // 🧠 First effect: load stored token
    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        if (storedToken) {
            setToken(storedToken);
        }
    }, []);

    // 🧠 Second effect: once token changes, configure axios + fetch data
    useEffect(() => {
        if (token) {
            axios.defaults.headers.common["Authorization"] = `${token}`;
            fetchUser();
        } else {
            // 🧹 Clean up leftover Authorization headers
            delete axios.defaults.headers.common["Authorization"];
        }
        fetchCars(); // ✅ only fetch cars when token is set
    }, [token]);

    const value = {
        navigate,
        currency,
        axios,
        user,
        setUser,
        token,
        setToken,
        isOwner,
        setIsOwner,
        fetchUser,
        showLogin,
        setShowLogin,
        logout,
        fetchCars,
        cars,
        setCars,
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
