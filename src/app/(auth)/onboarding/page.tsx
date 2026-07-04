"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";
import { useRouter } from "next/navigation";

const steps = [
  { id: "personal", title: "Personal Details" },
  { id: "routine", title: "Daily Routine" },
  { id: "goals", title: "Your Goals" },
  { id: "preferences", title: "Preferences" },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep((prev) => prev + 1);
    else router.push("/dashboard");
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-xl border border-border/50 bg-card p-8 md:p-10">
        <div className="mb-10">
          <h1 className="text-2xl font-bold tracking-tight mb-2">Welcome to LifeOS AI</h1>
          <p className="text-muted-foreground text-sm">Let's personalize your experience.</p>

          <div className="flex items-center justify-between mt-8 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-border rounded-full -z-10" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full -z-10 transition-all duration-500"
              style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            />

            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-500 ${index <= currentStep ? 'bg-primary text-primary-foreground' : 'bg-background border-2 border-border text-muted-foreground'}`}>
                  {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
                </div>
                <span className="text-xs font-medium hidden md:block text-muted-foreground">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-h-[280px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {currentStep === 0 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">Personal Information</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Age</Label>
                      <Input type="number" placeholder="25" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Profession</Label>
                      <Input placeholder="Software Engineer" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Time Zone</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="est">EST</SelectItem>
                        <SelectItem value="pst">PST</SelectItem>
                        <SelectItem value="ist">IST</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">Daily Routine</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Wake-up Time</Label>
                      <Input type="time" defaultValue="07:00" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Sleep Time</Label>
                      <Input type="time" defaultValue="23:00" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Work Start</Label>
                      <Input type="time" defaultValue="09:00" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Work End</Label>
                      <Input type="time" defaultValue="17:00" />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">What are your main goals?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {["Improve Productivity", "Better Health & Fitness", "Learn New Skills", "Work-Life Balance", "Financial Growth", "Mindfulness"].map((goal) => (
                      <div key={goal} className="flex items-center gap-3 p-3.5 rounded-lg border border-border/50 bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer">
                        <Switch id={`goal-${goal}`} />
                        <Label htmlFor={`goal-${goal}`} className="cursor-pointer flex-1 text-sm">{goal}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">Notification Preferences</h2>
                  <div className="space-y-5">
                    <div className="flex items-center justify-between py-2">
                      <div>
                        <Label className="text-sm">Smart Reminders</Label>
                        <p className="text-xs text-muted-foreground">AI determines the best time to remind you.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div>
                        <Label className="text-sm">Escalating Alarms</Label>
                        <p className="text-xs text-muted-foreground">Play a loud alarm if tasks are repeatedly ignored.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Reminder Style</Label>
                      <Select defaultValue="gentle">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gentle">Gentle</SelectItem>
                          <SelectItem value="balanced">Balanced</SelectItem>
                          <SelectItem value="strict">Strict</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/50">
          <Button variant="outline" onClick={handlePrev} disabled={currentStep === 0}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button onClick={handleNext}>
            {currentStep === steps.length - 1 ? "Complete Setup" : "Continue"}
            {currentStep !== steps.length - 1 && <ChevronRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
