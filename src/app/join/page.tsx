'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth-context";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

const benefits = [
  "Earn XP and level up your skills",
  "Get hints from our AI helper",
  "Compete in live coding battles",
  "Unlock exclusive badges and achievements"
];

export default function JoinPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const username = formData.get('username') as string || 'CodeWizard123';
    login({ name: username });
    router.push('/arena');
  };

  return (
    <div className="flex items-center justify-center min-h-full py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl w-full">
        <div className="space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-primary tracking-wider">Join the Arena</h1>
          <p className="text-lg text-muted-foreground">
            Create your account to start your journey. Climb the leaderboard, challenge your friends, and become a coding legend.
          </p>
          <ul className="space-y-4">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-primary" />
                <span className="text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Create an Account</CardTitle>
            <CardDescription>Enter your details below to get started.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input id="username" name="username" placeholder="CodeWizard123" required className="input-glow" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" required className="input-glow" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required className="input-glow" />
              </div>
              <Button type="submit" className="w-full !mt-6">Join the Arena</Button>
              <div className="mt-4 text-center text-sm">
                Already have an account?{" "}
                <Link href="/signin" className="hover:text-primary">
                  Sign in
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
