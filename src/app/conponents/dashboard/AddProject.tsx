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
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"




const formSchema = z.object({
  title: z.string().nonempty({ message: "Title is required" }),
  description: z.string().optional(),
  startDate: z.string().nonempty({ message: "Start date is required" }), // YYYY-MM-DD
  endDate: z.string().nonempty({ message: "End date is required" }),
  projectMangerName: z.string().optional(),
  projectMangerId: z.string().nonempty({ message: "Project Manager ID is required" }),
  status: z.enum(["PLANNED", "IN_PROGRESS", "COMPLETED", "ON_HOLD"]), // required now
  teamId: z.array(z.number()).nonempty({ message: "At least one team member is required" }),
  isActive: z.boolean().optional(),
  clientName: z.string().optional(),
  clientNumber: z.number().optional(),
  srsFile: z.string().optional(),
});


export function AddProject({
    className,
    ...props
}: React.HtmlHTMLAttributes<HTMLDivElement>) {
    
    const router = useRouter()
  

const form = useForm<z.infer<typeof formSchema>>({
  resolver: zodResolver(formSchema),
  defaultValues: {
    title: "",
    description: "",
    startDate: new Date().toISOString().slice(0, 10), // "YYYY-MM-DD"
    endDate: new Date().toISOString().slice(0, 10),
    status: "PLANNED",
    teamId: [],                     
    isActive: true,
    clientName: "",
    projectMangerName: "",
    projectMangerId: "",
    clientNumber: undefined,
    srsFile: "",
  },
});

const { reset } = form


    const onSubmit  =async (data : z.infer<typeof formSchema>) =>{
        const payload = {
    title: data.title,
    description: data.description,
    startDate: data.startDate,           
    endDate: data.endDate,               
    projectMangerId: data.projectMangerId, 
    projectMangerName: data.projectMangerName,
    status: data.status,
    teamId: data.teamId,    
    isActive: data.isActive,
    clientName: data.clientName,
  };

  // if(isNaN(payload?.projectMangerId)){
  //   return toast.error("Manger ID should be a number")
  // }

  console.log("Payload to backend:", payload);

  try {
    const response = await axios.post("http://localhost:3000/project/create",payload)
    const toastId = toast.loading("Project creating....")
    if(response?.data?.success){
      toast.success(response?.data?.message || "Project created successfully",{id:toastId})
      reset()
    }
  } catch (error:any) {
    console.log(error)
    toast.error(error?.response?.data?.message||"Something went wrong")
    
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
    {/* Title */}
    <FormField
      control={form.control}
      name="title"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Title</FormLabel>
          <FormControl>
            <Input placeholder="Enter Title" {...field} />
          </FormControl>
          <FormDescription className="sr-only">Title Field</FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Description */}
    <FormField
      control={form.control}
      name="description"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Description</FormLabel>
          <FormControl>
            <Input placeholder="Enter Description" {...field} />
          </FormControl>
          <FormDescription className="sr-only">Description Field</FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Start Date */}
    <FormField
      control={form.control}
      name="startDate"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Start Date</FormLabel>
          <FormControl>
            <Input type="date" {...field} />
          </FormControl>
          <FormDescription className="sr-only">Start Date Field</FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* End Date */}
    <FormField
      control={form.control}
      name="endDate"
      render={({ field }) => (
        <FormItem>
          <FormLabel>End Date</FormLabel>
          <FormControl>
            <Input type="date" {...field} />
          </FormControl>
          <FormDescription className="sr-only">End Date Field</FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Project Manager Name */}
    <FormField
      control={form.control}
      name="projectMangerName"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Project Manager Name</FormLabel>
          <FormControl>
            <Input placeholder="Enter Manager Name" {...field} />
          </FormControl>
          <FormDescription className="sr-only">Project Manager Name Field</FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Project Manager ID */}
    <FormField
      control={form.control}
      name="projectMangerId"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Project Manager ID</FormLabel>
          <FormControl>
            <Input placeholder="Enter Manager ID" {...field} />
          </FormControl>
          <FormDescription className="sr-only">Project Manager ID Field</FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Status */}
    <FormField
      control={form.control}
      name="status"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Status</FormLabel>
          <FormControl>
            <Select value={field.value}
        onValueChange={field.onChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PLANNED">PLANNED</SelectItem>
                <SelectItem value="IN_PROGRESS">IN_PROGRESS</SelectItem>
                <SelectItem value="COMPLETED">COMPLETED</SelectItem>
                <SelectItem value="ON_HOLD">ON_HOLD</SelectItem>
              </SelectContent>
            </Select>
          </FormControl>
          <FormDescription className="sr-only">Status Field</FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Team IDs */}
    <FormField
      control={form.control}
      name="teamId"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Team IDs</FormLabel>
          <FormControl>
            <Input
              type="text"
              placeholder="Enter team IDs separated by comma"
              value={field.value.join(",")}
              onChange={(e) =>
                field.onChange(e.target.value.split(",").map((id) => Number(id)))
              }
            />
          </FormControl>
          <FormDescription className="sr-only">
            Team IDs Field
          </FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Client Name */}
    <FormField
      control={form.control}
      name="clientName"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Client Name</FormLabel>
          <FormControl>
            <Input placeholder="Enter Client Name" {...field} />
          </FormControl>
          <FormDescription className="sr-only">Client Name Field</FormDescription>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Is Active */}
    <FormField
      control={form.control}
      name="isActive"
      render={({ field }) => (
        <FormItem className="flex items-center space-x-2">
          <FormControl>
            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
          </FormControl>
          <FormLabel>Is Active?</FormLabel>
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />

    {/* Submit Button */}
    <Button type="submit" className="text-center">Create Project</Button>
  </form>
</Form>


        </div>
     
    </div>
  )
}