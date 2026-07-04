"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  User, Bell, Shield, Palette, Goal, Sliders, Save, CheckCircle2,
  ChevronRight, Monitor, Sun, Moon, Laptop, Smartphone,
  Eye, EyeOff, Camera, LogOut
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

const timezones = ["UTC", "EST", "PST", "IST", "CET"];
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
    toast.success("Settings saved successfully!");
    setTimeout(() => setSaved(false), 3000);
  };

  const ActiveIcon = sections.find((s) => s.id === activeSection)?.icon || User;

  return (
    <div className="flex gap-8 min-h-[calc(100vh-10rem)]">
      <div className="w-56 shrink-0 hidden lg:flex flex-col gap-1">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${
                activeSection === section.id
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{section.label}</span>
              {activeSection === section.id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
            </button>
          );
        })}
      </div>

      <div className="flex-1 max-w-2xl">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <ActiveIcon className="w-5 h-5 text-primary" />
              <span className="text-lg font-medium capitalize">
                {sections.find((s) => s.id === activeSection)?.label}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            {activeSection === "profile" && (
              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className="relative group">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="Avatar" className="w-20 h-20 rounded-full bg-muted" />
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-base font-medium">John Doe</p>
                    <p className="text-sm text-muted-foreground">john@example.com</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" defaultValue="john@example.com" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" defaultValue="+1 (555) 123-4567" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="title">Job Title</Label>
                    <Input id="title" defaultValue="Software Engineer" />
                  </div>
                </div>
              </div>
            )}

            {activeSection === "preferences" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Time Zone</Label>
                    <Select defaultValue="est">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {timezones.map((tz) => (
                          <SelectItem key={tz} value={tz.toLowerCase().slice(0, 3)}>{tz}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Language</Label>
                    <Select defaultValue="english">
                      <SelectTrigger>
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
                  <div className="space-y-1.5">
                    <Label>Wake-up Time</Label>
                    <Input type="time" defaultValue="07:00" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Sleep Time</Label>
                    <Input type="time" defaultValue="23:00" />
                  </div>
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

            {activeSection === "goals" && (
              <div className="space-y-4">
                {[
                  { title: "Fitness", desc: "Set weekly workout targets", default: "30 min daily workout" },
                  { title: "Health", desc: "Track sleep and wellness", default: "8 hours of sleep" },
                  { title: "Career", desc: "Professional development", default: "Complete certification" },
                  { title: "Learning", desc: "Courses and skills", default: "Read 12 books this year" },
                  { title: "Personal", desc: "Personal growth", default: "Meditate daily" },
                ].map((goal) => (
                  <div key={goal.title} className="p-4 rounded-lg border border-border/50">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm font-medium">{goal.title}</p>
                        <p className="text-xs text-muted-foreground">{goal.desc}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Input defaultValue={goal.default} className="text-sm" />
                  </div>
                ))}
              </div>
            )}

            {activeSection === "notifications" && (
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <Label>Reminder Style</Label>
                  <Select defaultValue="balanced">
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
                <div className="space-y-1.5">
                  <Label>Notification Sound</Label>
                  <Select defaultValue="chime">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sounds.map((sound) => (
                        <SelectItem key={sound} value={sound.toLowerCase().replace(/\s+/g, "-")}>{sound}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Email Notifications", desc: "Daily summaries via email", default: true },
                    { label: "Push Notifications", desc: "Instant alerts on devices", default: true },
                    { label: "In-App Notifications", desc: "Show within the app", default: true },
                    { label: "Escalating Alarms", desc: "Loud alarms for critical overdue tasks", default: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch defaultChecked={item.default} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "appearance" && (
              <div className="space-y-6">
                <div>
                  <Label className="text-sm font-medium mb-3 block">Theme</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: Sun, label: "Light", value: "light" },
                      { icon: Moon, label: "Dark", value: "dark" },
                      { icon: Monitor, label: "System", value: "system" },
                    ].map((theme) => (
                      <button
                        key={theme.value}
                        className={`p-4 rounded-lg border flex flex-col items-center gap-2 transition-all ${
                          theme.value === "system"
                            ? "border-primary/50 bg-primary/5"
                            : "border-border/50 hover:border-border"
                        }`}
                      >
                        <theme.icon className={`w-5 h-5 ${theme.value === "system" ? "text-primary" : "text-muted-foreground"}`} />
                        <span className={`text-xs font-medium ${theme.value === "system" ? "text-primary" : ""}`}>{theme.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-3 block">Accent Color</Label>
                  <div className="flex gap-2">
                    {["#6C63FF", "#22c55e", "#f97316", "#ef4444", "#3b82f6", "#a855f7", "#ec4899"].map((color) => (
                      <button
                        key={color}
                        className="w-9 h-9 rounded-lg transition-transform hover:scale-110 border-2"
                        style={{ backgroundColor: color, borderColor: color === "#6C63FF" ? color : "transparent" }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSection === "security" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-medium">Change Password</p>
                  <div className="space-y-1.5">
                    <Label>Current Password</Label>
                    <div className="relative">
                      <Input type={showPassword ? "text" : "password"} className="pr-10" />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>New Password</Label>
                    <Input type="password" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Confirm Password</Label>
                    <Input type="password" />
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 border-t border-border/50">
                  <div>
                    <p className="text-sm font-medium">Two-Factor Authentication</p>
                    <p className="text-xs text-muted-foreground">Add extra security to your account</p>
                  </div>
                  <Switch defaultChecked={false} />
                </div>

                <div className="border-t border-border/50 pt-4">
                  <p className="text-sm font-medium mb-3">Active Sessions</p>
                  <div className="space-y-2">
                    {activeSessions.map((session) => {
                      const Icon = session.icon;
                      return (
                        <div key={session.id} className="flex items-center justify-between py-3">
                          <div className="flex items-center gap-3">
                            <Icon className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm">{session.device}</p>
                              <p className="text-xs text-muted-foreground">{session.location}</p>
                            </div>
                          </div>
                          {session.active ? (
                            <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">Active</span>
                          ) : (
                            <span className="text-xs text-muted-foreground">2h ago</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-between">
              <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
              <Button onClick={handleSave} size="sm">
                {saved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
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
