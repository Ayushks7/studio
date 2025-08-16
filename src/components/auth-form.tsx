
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
import { useRouter } from "next/navigation";

const signInSchema = z.object({
  rollno: z.string().regex(/^1601\d{8}$/, "Please enter a valid 12-digit roll number starting with 1601."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

const signUpSchema = z.object({
    rollno: z.string().regex(/^1601\d{8}$/, "Please enter a valid 12-digit roll number starting with 1601."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(8, "Password must be at least 8 characters.")
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});


type SignInFormData = z.infer<typeof signInSchema>;
type SignUpFormData = z.infer<typeof signUpSchema>;


export function AuthForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  
  const signInForm = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });

  const signUpForm = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });


  const onSignInSubmit = (data: SignInFormData) => {
    setIsSubmitting(true);
    
    const userStore: SignUpFormData[] = JSON.parse(localStorage.getItem('userAccounts') || '[]');
    const userInDb = userStore.find((user) => user.rollno === data.rollno);

    if (!userInDb) {
         toast({
            title: "Sign In Failed",
            description: "An account with this roll number does not exist.",
            variant: "destructive",
        });
        setIsSubmitting(false);
        return;
    }

    if (userInDb.password === data.password) {
        toast({
            title: "Welcome Back!",
            description: "You have been successfully logged in.",
        });
        // This is key: store the current user's roll number to link profile
        localStorage.setItem('currentUserRollno', data.rollno);
        
        setTimeout(() => {
            const hasProfile = !!localStorage.getItem('userProfile');
            const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');

            // Check if profile exists AND belongs to this user
            if (hasProfile && userProfile.id === data.rollno) {
                router.push('/dashboard');
            } else {
                // If no profile, or profile for another user, go to onboarding
                router.push('/onboarding');
            }
            setIsSubmitting(false);
        }, 1000);
    } else {
        toast({
            title: "Sign In Failed",
            description: "Invalid credentials. Please check your password.",
            variant: "destructive",
        });
        setIsSubmitting(false);
    }
  };

  const onSignUpSubmit = (data: SignUpFormData) => {
    setIsSubmitting(true);
    
    const userStore: SignUpFormData[] = JSON.parse(localStorage.getItem('userAccounts') || '[]');
    const userExists = userStore.find((user) => user.rollno === data.rollno);

    if (userExists) {
        toast({
            title: "Sign Up Failed",
            description: "An account with this roll number already exists.",
            variant: "destructive",
        });
        setIsSubmitting(false);
        return;
    }
    
    userStore.push(data);
    localStorage.setItem('userAccounts', JSON.stringify(userStore));
     // This is key: store the current user's roll number to link profile
    localStorage.setItem('currentUserRollno', data.rollno);

    toast({
      title: "Account Created!",
      description: "You have been successfully signed up.",
    });
    setTimeout(() => {
        router.push('/onboarding');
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
            <form onSubmit={signInForm.handleSubmit(onSignInSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="rollno-in">College Roll No.</Label>
                <Input id="rollno-in" type="text" placeholder="1601..." {...signInForm.register("rollno")} />
                {signInForm.formState.errors.rollno && <p className="text-destructive text-xs">{signInForm.formState.errors.rollno.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-in">Password</Label>
                <Input id="password-in" type="password" {...signInForm.register("password")} />
                {signInForm.formState.errors.password && <p className="text-destructive text-xs">{signInForm.formState.errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
                Sign In
              </Button>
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
            <form onSubmit={signUpForm.handleSubmit(onSignUpSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="rollno-up">College Roll No.</Label>
                <Input id="rollno-up" type="text" placeholder="1601..." {...signUpForm.register("rollno")} />
                 {signUpForm.formState.errors.rollno && <p className="text-destructive text-xs">{signUpForm.formState.errors.rollno.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-up">Password</Label>
                <Input id="password-up" type="password" {...signUpForm.register("password")} />
                {signUpForm.formState.errors.password && <p className="text-destructive text-xs">{signUpForm.formState.errors.password.message}</p>}
              </div>
               <div className="space-y-2">
                <Label htmlFor="confirm-password-up">Confirm Password</Label>
                <Input id="confirm-password-up" type="password" {...signUpForm.register("confirmPassword")} />
                {signUpForm.formState.errors.confirmPassword && <p className="text-destructive text-xs">{signUpForm.formState.errors.confirmPassword.message}</p>}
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
