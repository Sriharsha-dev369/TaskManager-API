
const nodemailer = require("nodemailer")

const sendAssignEmail = async (to, taskDetails) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        })

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject: `New Task Assigned`,
            text: `You have been assigned a new task:\n ${taskDetails.title} \n Description: ${taskDetails.description} \n deadline: ${taskDetails.deadline} \n Priority: ${taskDetails.priority} \n Assigned By: ${taskDetails.createdBy}`,
        }

        await transporter.sendMail(mailOptions)
    }
    catch (err) {
        console.error("Error sending email:", err.message);
    }
}

module.exports = { sendAssignEmail }