
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Icons } from "./icons";

const authSchema = z.object({
  email: z.string().email().refine(
    (email) => email.endsWith(".edu"),
    "Please use your verified college email ID."
  ),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type AuthFormData = z.infer<typeof authSchema>;

export function AuthForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = (data: AuthFormData) => {
    setIsSubmitting(true);
    console.log(data);
    toast({
      title: "Welcome!",
      description: "You have been successfully logged in.",
    });
    // Simulate API call
    setTimeout(() => {
        // This would typically be a router.push() to the dashboard
        document.getElementById('login-link')?.click();
        setIsSubmitting(false);
    }, 1000);
  };
  
  return (
    <Tabs defaultValue="sign_in" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="sign_in">Sign In</TabsTrigger>
        <TabsTrigger value="sign_up">Sign Up</TabsTrigger>
      </TabsList>
      <TabsContent value="sign_in">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Sign In</CardTitle>
            <CardDescription>
              Enter your college credentials to access your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email-in">Email</Label>
                <Input id="email-in" type="email" placeholder="student@college.edu" {...register("email")} />
                {errors.email && <p className="text-destructive text-xs">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-in">Password</Label>
                <Input id="password-in" type="password" {...register("password")} />
                {errors.password && <p className="text-destructive text-xs">{errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
                Sign In
              </Button>
              <Link id="login-link" href="/dashboard" className="hidden">Login</Link>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="sign_up">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Sign Up</CardTitle>
            <CardDescription>
              Create an account with your verified college email.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email-up">Email</Label>
                <Input id="email-up" type="email" placeholder="student@college.edu" {...register("email")} />
                 {errors.email && <p className="text-destructive text-xs">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-up">Password</Label>
                <Input id="password-up" type="password" {...register("password")} />
                {errors.password && <p className="text-destructive text-xs">{errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
                Sign Up
              </Button>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
