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
import { handleSubmit } from "./action";
import { FormSchema } from "./schema";

const FormContact = () => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      username: "",
      email: "",
      message: "",
    },
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="my-8 md:mx-20 sm:mx-16 mx-12 space-y-4"
      >
        <div className="flex md:flex-row flex-col justify-center items-center md:space-x-4 md:space-y-0 space-y-4">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="md:text-xl text-lg text-secondary font-UrbanistExtraBold">
                  Username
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
                  Email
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
                Message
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
