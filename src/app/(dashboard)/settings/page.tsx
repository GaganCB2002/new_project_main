"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  User, Bell, Shield, Palette, Goal, Sliders, Save, CheckCircle2,
  ChevronRight, Monitor, Sun, Moon, Smartphone, Laptop, Clock,
  Globe, Eye, EyeOff, Camera, LogOut
} from "lucide-react";
import { toast } from "sonner";

const sections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "preferences", label: "Preferences", icon: Sliders },
  { id: "goals", label: "Goals", icon: Goal },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Shield },
];

const timezones = ["UTC (Coordinated Universal Time)", "EST (Eastern Standard Time)", "PST (Pacific Standard Time)", "IST (Indian Standard Time)", "CET (Central European Time)"];
const languages = ["English", "Spanish", "French", "German", "Japanese", "Hindi"];
const sounds = ["Chime", "Bell", "Digital", "Gentle Tap", "Nature"];

const activeSessions = [
  { id: 1, device: "MacBook Pro", location: "San Francisco, US", icon: Laptop, active: true },
  { id: 2, device: "iPhone 15", location: "San Francisco, US", icon: Smartphone, active: false },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    toast.success("Settings saved successfully!", {
      description: "Your changes have been applied.",
    });
    setTimeout(() => setSaved(false), 3000);
  };

  const renderSection = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-6">
              <div className="relative group">
                <Avatar className="w-24 h-24 border-4 border-primary/20 cursor-pointer">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold">John Doe</h3>
                <p className="text-sm text-muted-foreground">Premium Member</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input defaultValue="John Doe" className="h-12 rounded-xl bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input defaultValue="john@example.com" className="h-12 rounded-xl bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input defaultValue="+1 (555) 123-4567" className="h-12 rounded-xl bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label>Job Title</Label>
                <Input defaultValue="Software Engineer" className="h-12 rounded-xl bg-background/50" />
              </div>
            </div>
          </div>
        );

      case "preferences":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Time Zone</Label>
                <Select defaultValue="est">
                  <SelectTrigger className="h-12 rounded-xl bg-background/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timezones.map((tz) => (
                      <SelectItem key={tz} value={tz.toLowerCase().slice(0, 3)}>{tz}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Language</Label>
                <Select defaultValue="english">
                  <SelectTrigger className="h-12 rounded-xl bg-background/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang} value={lang.toLowerCase()}>{lang}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Wake-up Time</Label>
                <Input type="time" defaultValue="07:00" className="h-12 rounded-xl bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label>Sleep Time</Label>
                <Input type="time" defaultValue="23:00" className="h-12 rounded-xl bg-background/50" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        );

      case "goals":
        return (
          <div className="space-y-6">
            {[
              { title: "Fitness", desc: "Set weekly workout targets and health goals", default: "30 min daily workout" },
              { title: "Health", desc: "Track sleep, nutrition, and wellness", default: "8 hours of sleep" },
              { title: "Career", desc: "Define professional development milestones", default: "Complete certification" },
              { title: "Learning", desc: "Track courses, books, and skills", default: "Read 12 books this year" },
              { title: "Personal", desc: "Personal growth and relationship goals", default: "Meditate daily" },
            ].map((goal) => (
              <div key={goal.title} className="p-5 rounded-2xl glass">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold">{goal.title}</h4>
                    <p className="text-sm text-muted-foreground">{goal.desc}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Input defaultValue={goal.default} className="h-10 rounded-xl bg-background/50 mt-2" />
              </div>
            ))}
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Reminder Style</Label>
              <Select defaultValue="balanced">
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
            <div className="space-y-2">
              <Label>Notification Sound</Label>
              <Select defaultValue="chime">
                <SelectTrigger className="h-12 rounded-xl bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sounds.map((sound) => (
                    <SelectItem key={sound} value={sound.toLowerCase().replace(/\s+/g, "-")}>{sound}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-4">
              {[
                { label: "Email Notifications", desc: "Receive daily summaries via email", default: true },
                { label: "Push Notifications", desc: "Get instant alerts on your devices", default: true },
                { label: "In-App Notifications", desc: "Show notifications within the app", default: true },
                { label: "Escalating Alarms", desc: "Play loud alarms for critical overdue tasks", default: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-4 rounded-2xl bg-background/30">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">{item.label}</Label>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch defaultChecked={item.default} />
                </div>
              ))}
            </div>
          </div>
        );

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-base font-semibold mb-3 block">Theme</Label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Sun, label: "Light", value: "light" },
                  { icon: Moon, label: "Dark", value: "dark" },
                  { icon: Monitor, label: "System", value: "system" },
                ].map((theme) => (
                  <button
                    key={theme.value}
                    className={`p-5 rounded-2xl flex flex-col items-center space-y-2 transition-all ${
                      theme.value === "system" ? "glass border-primary/30 bg-primary/5" : "glass hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                  >
                    <theme.icon className={`w-6 h-6 ${theme.value === "system" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`text-sm font-medium ${theme.value === "system" ? "text-primary" : ""}`}>{theme.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-base font-semibold mb-3 block">Accent Color</Label>
              <div className="flex space-x-3">
                {["#6C63FF", "#22c55e", "#f97316", "#ef4444", "#3b82f6", "#a855f7", "#ec4899"].map((color) => (
                  <button
                    key={color}
                    className="w-10 h-10 rounded-xl transition-transform hover:scale-110 border-2"
                    style={{ backgroundColor: color, borderColor: color === "#6C63FF" ? color : "transparent" }}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-semibold">Change Password</h4>
              <div className="space-y-2">
                <Label>Current Password</Label>
                <div className="relative">
                  <Input type={showPassword ? "text" : "password"} className="h-12 rounded-xl bg-background/50 w-full pr-10" />
                  <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" className="h-12 rounded-xl bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label>Confirm New Password</Label>
                <Input type="password" className="h-12 rounded-xl bg-background/50" />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-background/30">
              <div className="space-y-0.5">
                <Label className="text-sm font-medium">Two-Factor Authentication</Label>
                <p className="text-xs text-muted-foreground">Add an extra layer of security to your account</p>
              </div>
              <Switch defaultChecked={false} />
            </div>

            <div>
              <h4 className="font-semibold mb-3">Active Sessions</h4>
              <div className="space-y-3">
                {activeSessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 rounded-2xl bg-background/30">
                    <div className="flex items-center space-x-3">
                      <session.icon className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{session.device}</p>
                        <p className="text-xs text-muted-foreground">{session.location}</p>
                      </div>
                    </div>
                    {session.active ? (
                      <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">Active</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">Last seen 2h ago</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const ActiveIcon = sections.find(s => s.id === activeSection)?.icon || User;

  return (
    <div className="flex gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[calc(100vh-10rem)]">
      <div className="w-64 shrink-0 hidden lg:flex flex-col space-y-1">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all text-left ${
                activeSection === section.id
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{section.label}</span>
              {activeSection === section.id && <ChevronRight className="w-4 h-4 ml-auto" />}
            </button>
          );
        })}
      </div>

      <div className="flex-1">
        <Card className="glass border-none shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-3">
              <ActiveIcon className="w-6 h-6 text-primary" />
              <CardTitle className="text-xl capitalize">{sections.find(s => s.id === activeSection)?.label}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderSection()}
            </motion.div>

            <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-between">
              <Button variant="outline" className="rounded-xl h-11 text-destructive hover:text-destructive hover:bg-destructive/10">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
              <Button
                onClick={handleSave}
                className="rounded-xl h-11 px-6 shadow-lg shadow-primary/25"
              >
                {saved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-300" />
                    Saved
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
