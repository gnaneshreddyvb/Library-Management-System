import { generateVerificationOtpEmailTemplate } from "./emailTemplates.js";
import { sendEmail } from "./sendEmails.js";

export async function sendVerificationCode(verificationCode, email, res) {
    try {
        const message = generateVerificationOtpEmailTemplate(verificationCode);
        
        // FIX: Added 'await' here to ensure the email finishes sending
        await sendEmail({
            email,
            subject: "Verification Code (GreatBooks Library Management System)",
            message,
        });

        res.status(200).json({
            success: true,
            message: 'Verification code sent to email successfully',
        });
    }
    catch (error) {
        // Now that we use await, this block will accurately catch transport errors!
        console.error('Error sending verification code:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to send verification code' 
        });
    }
}