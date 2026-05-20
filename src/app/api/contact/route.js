import { Resend } from "resend";


const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {

  try {

    const body = await req.json();

    const { name, email, message } = body;

    const data = await resend.emails.send({

      from: "Portfolio <onboarding@resend.dev>",

      to: "akpagucelestine@gmail.com",

      subject: `New message from ${name}`,

      html: `
        <h2>New Contact Message</h2>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    return Response.json({
      success: true,
      data,
    });

  } catch (error) {

    return Response.json({
      success: false,
      error: error.message,
    });
  }
}