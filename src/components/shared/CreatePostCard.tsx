"use client";

import { useForm } from "react-hook-form";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "~/trpc/react";

// validation form
const createPostFormSchema = z.object({
  title: z.string().max(100),
  description: z.string().max(1000),
});

// typescript type
type CreatePostFormSchema = z.infer<typeof createPostFormSchema>;

export const CreatePostCard = () => {
  const form = useForm<CreatePostFormSchema>({
    resolver: zodResolver(createPostFormSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const createPostMutation = api.post.createPost.useMutation({
    onSuccess: () => {
      alert("Created succes!");
      form.reset();
    },
  });

  const handleCreatePost = (values: CreatePostFormSchema) =>
    createPostMutation.mutate({
      title: values.title,
      description: values.description,
    });

  return (
    <Form {...form}>
      <Card>
        <CardHeader>
          <CardTitle>Ask a Qeustion</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div>
              <Avatar className="size-14">
                <AvatarFallback>123</AvatarFallback>
                <AvatarImage src="" />
              </Avatar>
            </div>

            {/* Input section */}
            <div className="w-full space-y-2">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="Title of your question" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="Detail of your question"
                        className="min-h-24"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button
            disabled={createPostMutation.isPending}
            onClick={form.handleSubmit(handleCreatePost)}
          >
            {createPostMutation.isPending
              ? "Submiting post..."
              : "Submit Question"}
          </Button>
        </CardFooter>
      </Card>
    </Form>
  );
};
