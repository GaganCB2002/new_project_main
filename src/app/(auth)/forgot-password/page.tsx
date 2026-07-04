"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl border border-border/50 bg-card p-8">
        {!submitted ? (
          <>
            <div className="text-center mb-8">
              <img src="/logo.svg" alt="LifeOS" className="h-10 mx-auto mb-4" />
              <h1 className="text-2xl font-bold tracking-tight mb-2">Forgot Password</h1>
              <p className="text-muted-foreground text-sm">Enter your email and we'll send you a reset link.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={!email}>
                Send Reset Link
              </Button>
            </form>

            <div className="mt-8 text-center">
              <Link href="/login" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to login
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
              <Mail className="w-7 h-7 text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold tracking-tight mb-2">Check your email</h2>
            <p className="text-muted-foreground mb-6 text-sm">
              We've sent a password reset link to <strong className="text-foreground">{email}</strong>
            </p>
            <div className="inline-flex items-center gap-1.5 text-sm text-emerald-500 font-medium bg-emerald-500/10 px-4 py-2 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              <span>Email sent successfully</span>
            </div>
            <div className="mt-8">
              <Link href="/login" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to login
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
