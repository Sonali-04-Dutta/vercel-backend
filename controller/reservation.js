import ErrorHandler from "../middlewares/error.js";
import { Reservation } from "../models/reservationSchema.js";

export const sendReservation = async (req, res, next) => {
    const { firstName, lastName, email, phone, time, date } = req.body || {};


    // Validation
    if (!firstName || !lastName || !email || !phone || !time || !date) {
        return next(new ErrorHandler("Please fill the reservation form!", 400));
    }

    try {
        await Reservation.create({ firstName, lastName, email, phone, time, date });

        res.status(201).json({
            success: true,
            message: "Reservation Sent Successfully!",
        });
    } catch (error) {
        //handle moongoose validation errots
        if (error.name === "ValidationError") {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            return next(new ErrorHandler(validationErrors.join(" , "), 400));
        }
        //handle other errors
       return  next(error); // pass unexpected errors
    }
};

export default sendReservation;
