import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);

export function sendSMS(msg){
  return client.messages.create({
    body: msg,
    from: process.env.TWILIO_PHONE,
    to: "+91XXXXXXXXXX"
  });
}
