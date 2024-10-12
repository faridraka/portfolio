import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Button from "../../components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../components/ui/form";
import { Input } from "../../components/ui/input";
import { FormSchema } from "./schema";
import { EmailAction } from "./action";
import { toast } from "../../hooks/use-toast";

const FormContact = () => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      username: "",
      email: "",
      message: "",
    },
  });

  const submit = async(values: z.infer<typeof FormSchema>) => {
    const response = await EmailAction(values)
    if(response.status == 200){
      toast({
        title: "Succes",
        description: "Succesfully for your message"
      })
    } else {
      toast({
        title: "Error",
        description: "Something Wrong",
      });
    }
    form.reset()
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(submit)}
        className="my-8 md:mx-20 sm:mx-16 mx-12 space-y-4"
      >
        <div className="flex md:flex-row flex-col justify-center items-start md:space-x-4 md:space-y-0 space-y-4">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="md:text-xl text-lg text-secondary font-UrbanistExtraBold">
                  Your Name
                </FormLabel>
                <FormControl>
                  <Input {...field} autoComplete="off" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="md:text-xl text-lg text-secondary font-UrbanistExtraBold">
                  Your Email
                </FormLabel>
                <FormControl>
                  <Input {...field} autoComplete="off" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="md:text-xl text-lg text-secondary font-UrbanistExtraBold">
                Your Message
              </FormLabel>
              <FormControl>
                <textarea
                  className="w-full h-32 bg-transparent md:text-xl text-lg text-secondary font-UrbanistExtraBold outline-none border-b-2"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="bg-fourth py-2 px-4 rounded-xl text-base font-UrbanistThin font-medium"
        >
          Submit
        </Button>
      </form>
    </Form>
  );
};

export default FormContact;
