import cron from "node-cron";
import { Borrow } from "../models/borrowModel.js";
import { User } from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmails.js";

export const notifyUsers = () => {
    cron.schedule("*/10 * * * *", async () => {
        try {
            const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

            const borrowers = await Borrow.find({
                dueDate: {
                    $lt: oneDayAgo,
                },
                returnDate: null,
                notified: false,
            });

            for (const element of borrowers) {
                if (element.user) {
                    const user = await User.findById(element.user);

                    if (user && user.email) {
                        await sendEmail({
                            email: user.email,
                            subject: "Book Return Reminder",
                            message: `Hello ${user.name},

This is a reminder that the book "${element.book.title}" you borrowed is overdue.

Please return it as soon as possible to avoid any late fees.

Thank you,
Library Management System`,
                        });

                        element.notified = true;
                        await element.save();
                    }
                }
            }
        } catch (error) {
            console.error("Some Error Occurred while notifying users:", error);
        }
    });
};