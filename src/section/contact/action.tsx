import { z } from "zod";
import { FormSchema } from "./schema";

export const handleSubmit = (values: z.infer<typeof FormSchema>) => {
  console.log(values.message);
};
