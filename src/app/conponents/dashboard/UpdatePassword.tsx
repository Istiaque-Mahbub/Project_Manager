"use client"
import { useForm } from "react-hook-form"
import z from "zod"
import {zodResolver} from "@hookform/resolvers/zod"
import { Form, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { FormDescription } from '@/components/ui/form';
import { FormControl } from '@/components/ui/form';
import Password from "../ui/Password";
import { toast } from "sonner";
import axios from "axios";
import { Button } from "@/components/ui/button";


const formSchema = z.object({
    oldPassword: z
    .string()
    .nonempty({ message: "This is required" }),
    newPassword:z
    .string()
    .nonempty({ message: "This is required" })
})

export default function UpdatePassword() {

     const form = useForm<z.infer<typeof formSchema>>({
            resolver:zodResolver(formSchema),
            defaultValues:{
                oldPassword:"",
                newPassword:""
            }
        })


        const onSubmit  =async (data : z.infer<typeof formSchema>) =>{
        const payload = {
          oldPassword:data.oldPassword,
          newPassword:data.newPassword
        }

        console.log(data)

        const toastId = toast.loading("Password updating.......")

       try {
        const res = await axios.post(
  "http://localhost:3000/project/updatePassword",
  payload,
  {
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true,
  }
);

console.log(res)

        if(res?.data?.success) {

          toast.success("Password changed successfully",{id:toastId})

         
          
        }
if(!res?.data?.success) {

            toast.error(res?.data?.message || "Something went wrong", { id: toastId });
          
        }

       } catch (error:any) {
        console.log(error)
        toast.error(error?.data?.message,{id:toastId})
       }

    }

  return (
    <div>
       <Form {...form}>
                
                <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
             {/* OldPassword */}

                <FormField
          control={form.control}
          name="oldPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Old Password</FormLabel>
              <FormControl>
                <Password  {...field}></Password>
              </FormControl>
              <FormDescription className="sr-only">
                Old password Field
              </FormDescription>
              <FormMessage className="text-red-500 text-sm"/>
            </FormItem>
          )}
        />

        {/* Password */}
                <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>New Password</FormLabel>
              <FormControl>
                <Password  {...field}></Password>
              </FormControl>
              <FormDescription className="sr-only">
                New Password Field
              </FormDescription>
              <FormMessage className="text-red-500 text-sm"/>
            </FormItem>
          )}
        />
        <Button className="mt-2" type="submit">Update Password</Button>

                </form>

            </Form> 
    </div>
  )
}
