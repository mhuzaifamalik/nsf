const nodemailer = require('nodemailer');

const sendMail = async (to, subject, html, cc) => {
    return new Promise(async (resolve, reject) => {
        // Create a nodemailer transporter using your email service provider's SMTP settings
        const transporter = nodemailer.createTransport({
            host: 'gulamaneahlebait.com',
            port: 465,
            // secure: true,
            auth: {
                user: 'info@gulamaneahlebait.com',
                pass: 'd_q~?34LPwQx'
            }
        });

        // Construct the email message
        const mailOptions = cc ? {
            from: 'info@gulamaneahlebait.com',
            to,
            subject,
            html,
            cc
        } : {
            from: 'info@gulamaneahlebait.com',
            to: to,
            subject: subject,
            html: html
        };

        // Send the email
        await transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                reject(error);
            } else {
                resolve(info);
            }
            // Add this inside the sendMail function, before the transporter.sendMail call
            console.log('Sending email to:', to);

        });
    });
};

module.exports = sendMail;