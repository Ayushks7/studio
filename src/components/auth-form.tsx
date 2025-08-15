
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
  rollno: z.string().regex(/^1601\d{8}$/, "Please enter a valid 12-digit roll number starting with 1601."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type AuthFormData = z.infer<typeof authSchema>;

export function AuthForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSignInSubmit = (data: AuthFormData) => {
    setIsSubmitting(true);
    console.log(data);
    toast({
      title: "Welcome Back!",
      description: "You have been successfully logged in.",
    });
    // Simulate API call
    setTimeout(() => {
        // This would typically be a router.push() to the dashboard
        document.getElementById('login-link')?.click();
        setIsSubmitting(false);
    }, 1000);
  };

  const onSignUpSubmit = (data: AuthFormData) => {
    setIsSubmitting(true);
    console.log(data);
    toast({
      title: "Account Created!",
      description: "You have been successfully signed up.",
    });
    // Simulate API call
    setTimeout(() => {
        // This would typically be a router.push() to the dashboard
        document.getElementById('onboarding-link')?.click();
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
            <form onSubmit={handleSubmit(onSignInSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="rollno-in">College Roll No.</Label>
                <Input id="rollno-in" type="text" placeholder="1601..." {...register("rollno")} />
                {errors.rollno && <p className="text-destructive text-xs">{errors.rollno.message}</p>}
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
              Create an account with your verified college roll number.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSignUpSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="rollno-up">College Roll No.</Label>
                <Input id="rollno-up" type="text" placeholder="1601..." {...register("rollno")} />
                 {errors.rollno && <p className="text-destructive text-xs">{errors.rollno.message}</p>}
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
              <Link id="onboarding-link" href="/onboarding" className="hidden">Onboarding</Link>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
