import * as nodemailer from 'nodemailer';

export async function sendVerificationEmail(user: { email: string; verificationToken: string; }) {
    // Create a test account and transporter using Ethereal
    const testAccount = await nodemailer.createTestAccount();
    const transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });

    const info = await transporter.sendMail({
        from: '"ParcelBuddy" <no-reply@parcelbuddy.com>',
        to: user.email,
        subject: 'Verify your email',
        html: `<p>Click <a href="http://localhost:3000/users/verify?token=${user.verificationToken}">here</a> to verify your email.</p>`,
    });

    // Log the Ethereal preview URL for testing
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
}