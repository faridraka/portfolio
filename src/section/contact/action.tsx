import { z } from "zod";
import { FormSchema } from "./schema";
import emailjs from "@emailjs/browser"

export const EmailAction = async(values: z.infer<typeof FormSchema>) => {

  const serviceId = "service_znyeq28";
  const templateId = "template_6ielj3h";
  const publicIKey = "5rsR204gE3JdxKZCE";

  const emailOptions = {
    from_name : values.username,
    from_email : values.email,
    to_name : "Farid Raka Pratama",
    message : values.message
  }

  const response = await emailjs.send(serviceId,templateId,emailOptions,publicIKey)
  return response
};
