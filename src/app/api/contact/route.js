import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request) {
  try {
    const { name, email, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'All fields are required' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Invalid email address' },
        { status: 400 }
      )
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    const mailOptionsToCompany = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: #D4C5B0; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #5C5143; margin: 0;">New Contact Form Submission</h1>
          </div>
          <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #5C5143; border-bottom: 2px solid #D4C5B0; padding-bottom: 10px;">Contact Details</h2>
            <p><strong style="color: #5C5143;">Name:</strong> ${name}</p>
            <p><strong style="color: #5C5143;">Email:</strong> ${email}</p>
            <h2 style="color: #5C5143; border-bottom: 2px solid #D4C5B0; padding-bottom: 10px; margin-top: 30px;">Message</h2>
            <p style="line-height: 1.6; color: #333;">${message}</p>
          </div>
          <div style="text-align: center; margin-top: 20px; color: #888; font-size: 12px;">
            <p>This email was sent from the Arrowhead Hospice website contact form.</p>
          </div>
        </div>
      `,
    }

    const mailOptionsToCustomer = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting Arrowhead Hospice',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: #D4C5B0; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #5C5143; margin: 0;">Arrowhead Hospice</h1>
            <p style="color: #5C5143; margin: 5px 0 0 0;">Compassionate Care</p>
          </div>
          <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #5C5143;">Thank you for reaching out!</h2>
            <p style="line-height: 1.6; color: #333;">Dear ${name},</p>
            <p style="line-height: 1.6; color: #333;">
              Thank you for contacting Arrowhead Hospice. We have received your message and one of our team members 
              will get back to you as soon as possible.
            </p>
            <p style="line-height: 1.6; color: #333;">
              If you need immediate assistance, please don't hesitate to call us at:
            </p>
            <p style="text-align: center; margin: 20px 0;">
              <a href="tel:747-609-3201" style="color: #D4C5B0; font-size: 20px; font-weight: bold; text-decoration: none;">
                747-609-3201
              </a>
            </p>
            <p style="line-height: 1.6; color: #333;">
              <strong>Office Hours:</strong><br>
              Monday - Friday: 10:00 AM - 4:00 PM<br>
              <em style="color: #888;">On-call services available during non-office hours, weekends & holidays</em>
            </p>
            <p style="line-height: 1.6; color: #333; margin-top: 30px;">
              Best regards,<br>
              <strong>Arrowhead Hospice Team</strong>
            </p>
          </div>
          <div style="text-align: center; margin-top: 20px; color: #888; font-size: 12px;">
            <p>303 N Glenoaks Blvd #224, Burbank, CA 91502</p>
            <p>businessrelations@newsunrisestaffing.org</p>
          </div>
        </div>
      `,
    }

    await transporter.sendMail(mailOptionsToCompany)
    await transporter.sendMail(mailOptionsToCustomer)

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { message: 'Failed to send email' },
      { status: 500 }
    )
  }
}