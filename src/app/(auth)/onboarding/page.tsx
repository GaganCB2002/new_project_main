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
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-2xl glass p-8 md:p-12 rounded-[2rem] z-10 shadow-2xl">
        <div className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome to LifeOS AI</h1>
          <p className="text-muted-foreground">Let's personalize your experience. This will only take a minute.</p>
          
          {/* Stepper */}
          <div className="flex items-center justify-between mt-8 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-border rounded-full -z-10" />
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full -z-10 transition-all duration-500" 
              style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }} 
            />
            
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-500 ${index <= currentStep ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30' : 'bg-background border-2 border-border text-muted-foreground'}`}>
                  {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
                </div>
                <span className="text-xs font-medium hidden md:block text-muted-foreground">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-h-[300px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {currentStep === 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Personal Information</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Age</Label>
                      <Input type="number" placeholder="25" className="h-12 rounded-xl bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Profession</Label>
                      <Input placeholder="Software Engineer" className="h-12 rounded-xl bg-background/50" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Time Zone</Label>
                    <Select>
                      <SelectTrigger className="h-12 rounded-xl bg-background/50">
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC (Coordinated Universal Time)</SelectItem>
                        <SelectItem value="est">EST (Eastern Standard Time)</SelectItem>
                        <SelectItem value="pst">PST (Pacific Standard Time)</SelectItem>
                        <SelectItem value="ist">IST (Indian Standard Time)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Daily Routine</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Wake-up Time</Label>
                      <Input type="time" defaultValue="07:00" className="h-12 rounded-xl bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Sleep Time</Label>
                      <Input type="time" defaultValue="23:00" className="h-12 rounded-xl bg-background/50" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Work Start</Label>
                      <Input type="time" defaultValue="09:00" className="h-12 rounded-xl bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Work End</Label>
                      <Input type="time" defaultValue="17:00" className="h-12 rounded-xl bg-background/50" />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">What are your main goals?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {["Improve Productivity", "Better Health & Fitness", "Learn New Skills", "Work-Life Balance", "Financial Growth", "Mindfulness"].map((goal) => (
                      <div key={goal} className="flex items-center space-x-3 p-4 rounded-xl border border-border/50 bg-background/30 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer">
                        <Switch id={`goal-${goal}`} />
                        <Label htmlFor={`goal-${goal}`} className="cursor-pointer flex-1">{goal}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold">Notification Preferences</h2>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Smart Reminders</Label>
                        <p className="text-sm text-muted-foreground">AI will determine the best time to remind you.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Escalating Alarms</Label>
                        <p className="text-sm text-muted-foreground">Play a loud alarm if tasks are repeatedly ignored.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="space-y-2">
                      <Label>Reminder Style</Label>
                      <Select defaultValue="gentle">
                        <SelectTrigger className="h-12 rounded-xl bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gentle">Gentle (Subtle notifications)</SelectItem>
                          <SelectItem value="balanced">Balanced (Standard alerts)</SelectItem>
                          <SelectItem value="strict">Strict (Persistent alarms)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between mt-8 pt-8 border-t border-border/50">
          <Button 
            variant="outline" 
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="h-12 px-6 rounded-xl"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button 
            onClick={handleNext}
            className="h-12 px-8 rounded-xl shadow-lg shadow-primary/25"
          >
            {currentStep === steps.length - 1 ? "Complete Setup" : "Continue"}
            {currentStep !== steps.length - 1 && <ChevronRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
