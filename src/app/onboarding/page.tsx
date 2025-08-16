
'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Icons } from '@/components/icons';
import { useRouter } from 'next/navigation';
import type { Player } from '@/lib/types';

const onboardingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  department: z.string().min(1, 'Please enter your department.'),
  year: z.string().min(1, 'Please select your year of study.'),
});

type OnboardingFormData = z.infer<typeof onboardingSchema>;

export default function OnboardingPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      name: '',
      department: '',
      year: '',
    },
  });

  const onSubmit = (data: OnboardingFormData) => {
    setIsSubmitting(true);
    try {
      const rollno = localStorage.getItem('currentUserRollno');
      if (!rollno) {
        toast({
            title: 'Error',
            description: 'Could not identify user. Please sign in again.',
            variant: 'destructive',
        });
        router.push('/');
        return;
      }
      
      const userProfile: Player = {
        id: rollno,
        ...data,
        ratingPvP: 400,
        ratingPvC: 400,
        wins: 0,
        losses: 0,
        draws: 0,
        avatarUrl: `https://placehold.co/100x100.png`,
        friends: [],
      }
      localStorage.setItem('userProfile', JSON.stringify(userProfile));

      // This is a simplified way to manage all user profiles for searching
      const allProfiles = JSON.parse(localStorage.getItem('allUserProfiles') || '[]');
      const existingProfileIndex = allProfiles.findIndex((p: Player) => p.id === rollno);
      if (existingProfileIndex > -1) {
          allProfiles[existingProfileIndex] = userProfile;
      } else {
          allProfiles.push(userProfile);
      }
      localStorage.setItem('allUserProfiles', JSON.stringify(allProfiles));


      // Initialize empty game history
      localStorage.setItem('userGames', JSON.stringify([]));


      toast({
        title: 'Profile Complete!',
        description: "You're all set up. Welcome to Campus Clash Chess!",
      });

      setTimeout(() => {
        router.push('/dashboard');
        setIsSubmitting(false);
      }, 1000);
    } catch (error) {
        toast({
            title: 'Error',
            description: 'Could not save your profile. Please try again.',
            variant: 'destructive',
        });
        setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Complete Your Profile</CardTitle>
            <CardDescription>
              Just a few more details to get you started.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="department"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Department</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Computer Science" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="year"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year of Study</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your year" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1st Year">1st Year</SelectItem>
                          <SelectItem value="2nd Year">2nd Year</SelectItem>
                          <SelectItem value="3rd Year">3rd Year</SelectItem>
                          <SelectItem value="4th Year">4th Year</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
                  Save and Continue
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
