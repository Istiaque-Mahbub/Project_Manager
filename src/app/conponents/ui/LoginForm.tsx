"use client"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {zodResolver} from "@hookform/resolvers/zod"
import { toast } from "sonner"
import axios from "axios"
import Password from "./Password"
import { useRouter } from 'next/navigation';



const formSchema = z.object({
    email: z
    .string()
    .email({ message: "Invalid email address format." })
    .min(5, { message: "Email must be at least 5 characters long." })
    .max(100, { message: "Email cannot exceed 100 characters." })
    .nonempty({ message: "Email is required" }),
    password:z
    .string()
    .nonempty({ message: "Password is required" })
})


export function LoginForm({
    className,
    ...props
}: React.HtmlHTMLAttributes<HTMLDivElement>) {
    
    const router = useRouter()
  

    const form = useForm<z.infer<typeof formSchema>>({
        resolver:zodResolver(formSchema),
        defaultValues:{
            email:"",
            password:""
        }
    })



    const onSubmit  =async (data : z.infer<typeof formSchema>) =>{
        const payload = {
          email:data.email,
          password:data.password
        }

        console.log(data)

        const toastId = toast.loading("Login.......")

       try {
        const res = await axios.post(
  "http://localhost:3000/project/login",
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

          toast.success("User login successfully",{id:toastId})
          localStorage.setItem('token', res?.data?.accessToken);

          router.push(`/project/dashboard?email=${payload.email}&accessToken=${res.data.accessToken}`)
          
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
    <div className={cn("flex flex-col gap-10", className)} {...props}>

        <div className="flex flex-col items-center gap-4 text-center">

            <h1 className="text-2xl font-bold">Login to Your account</h1>

            <p className="text-sm text-gray-400 ">Enter your Email and Password bellow</p>

        </div>

        <div className="grid">

            <Form {...form}>
                
                <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
             {/* Email */} 

                <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input  placeholder="Enter your email" {...field} />
              </FormControl>
              <FormDescription className="sr-only">
                Email Field
              </FormDescription>
              <FormMessage className="text-red-500 text-sm"/>
            </FormItem>
          )}
        />

        {/* Password */}
                <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Password  {...field}></Password>
              </FormControl>
              <FormDescription className="sr-only">
                Password Field
              </FormDescription>
              <FormMessage className="text-red-500 text-sm"/>
            </FormItem>
          )}
        />
        <Button className="mt-2" type="submit">Login</Button>

                </form>

            </Form>

            {/* <p className="mt-4 text-sm">Don't have an account? <Link className="text-blue-500 font-semibold underline" href="/register">Register Now</Link></p> */}

        </div>
     
    </div>
  )
}