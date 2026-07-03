"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCheck, Bell, BellRing, AlertTriangle, RefreshCw, Info, Calendar, CheckCircle2, Clock, AlarmClock, X } from "lucide-react";

const allNotifications = [
  { id: 1, type: "alarm", title: "Urgent: Task Overdue", body: "Project report was due 2 hours ago. Immediate action required.", time: "5m ago", read: false, escalated: true },
  { id: 2, type: "reminder", title: "Team Standup in 15 min", body: "Don't forget the daily sync meeting.", time: "15m ago", read: false, escalated: false },
  { id: 3, type: "achievement", title: "7-Day Streak Achieved!", body: "You've completed all tasks for 7 consecutive days.", time: "1h ago", read: false, escalated: false },
  { id: 4, type: "insight", title: "Productivity Tip", body: "Your focus peaks between 9-11 AM. Schedule important tasks then.", time: "2h ago", read: true, escalated: false },
  { id: 5, type: "alarm", title: "Missed Medication Reminder", body: "You've missed your 8:00 PM medication. Please take it now.", time: "3h ago", read: false, escalated: true },
  { id: 6, type: "reminder", title: "Gym Session Scheduled", body: "Your workout starts in 1 hour. Get ready!", time: "3h ago", read: true, escalated: false },
  { id: 7, type: "achievement", title: "100 Tasks Completed", body: "You've reached a milestone of 100 completed tasks!", time: "1d ago", read: true, escalated: false },
  { id: 8, type: "insight", title: "Weekly Review Ready", body: "Your weekly productivity report is now available.", time: "1d ago", read: true, escalated: false },
];

const typeIcons: Record<string, React.ElementType> = {
  alarm: AlarmClock,
  reminder: Bell,
  achievement: CheckCircle2,
  insight: Info,
};

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "alarms">("all");
  const [notifications, setNotifications] = useState(allNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;
  const alarmCount = notifications.filter(n => n.type === "alarm").length;

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === "unread") return !n.read;
    if (activeTab === "alarms") return n.type === "alarm";
    return true;
  });

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const dismissNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const timeSince = (timeStr: string) => timeStr;

  const tabs = [
    { key: "all" as const, label: "All", count: notifications.length },
    { key: "unread" as const, label: "Unread", count: unreadCount },
    { key: "alarms" as const, label: "Alarms", count: alarmCount },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-1">Stay updated with your alerts and insights.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="rounded-xl h-10 glass" onClick={() => setNotifications([...allNotifications])}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button className="rounded-xl h-10 shadow-lg shadow-primary/25" onClick={markAllRead} disabled={unreadCount === 0}>
            <CheckCheck className="w-4 h-4 mr-2" />
            Mark All Read
          </Button>
        </div>
      </div>

      <div className="flex space-x-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2.5 rounded-2xl text-sm font-medium transition-all ${
              activeTab === tab.key
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "glass hover:bg-black/10 dark:hover:bg-white/10"
            }`}
          >
            {tab.label}
            <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
              activeTab === tab.key ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {filteredNotifications.length === 0 ? (
        <Card className="glass border-none shadow-xl">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Bell className="w-16 h-16 text-muted-foreground mb-4 opacity-30" />
            <h3 className="text-xl font-semibold mb-2">All caught up!</h3>
            <p className="text-muted-foreground text-sm">No notifications to show here.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card
                className={`glass border-none shadow-md transition-all hover:shadow-xl cursor-pointer ${
                  notification.escalated ? "bg-red-500/5 border-red-500/20" : ""
                } ${notification.read ? "opacity-60" : ""}`}
                onClick={() => markRead(notification.id)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        notification.type === "alarm"
                          ? "bg-red-500/15 text-red-500"
                          : notification.type === "achievement"
                          ? "bg-emerald-500/15 text-emerald-500"
                          : notification.type === "insight"
                          ? "bg-blue-500/15 text-blue-500"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {(() => {
                        const Icon = (typeIcons[notification.type] as React.ComponentType<{ className?: string }>) || Bell;
                        return <Icon className="w-5 h-5" />;
                      })()}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className={`font-semibold text-sm ${notification.escalated ? "text-red-500" : ""}`}>
                          {notification.title}
                          {!notification.read && (
                            <span className="ml-2 inline-block w-2 h-2 rounded-full bg-primary align-middle" />
                          )}
                        </h4>
                        <div className="flex items-center space-x-2 shrink-0">
                          <span className="text-xs text-muted-foreground">{timeSince(notification.time)}</span>
                          <button
                            onClick={(e) => { e.stopPropagation(); dismissNotification(notification.id); }}
                            className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                          >
                            <X className="w-3.5 h-3.5 text-muted-foreground" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{notification.body}</p>
                      {notification.escalated && (
                        <div className="flex items-center space-x-2 mt-2 text-xs font-semibold text-red-500">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>Escalated — requires attention</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
