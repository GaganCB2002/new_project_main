"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCheck, Bell, BellRing, AlertTriangle, RefreshCw, Info, CheckCircle2, AlarmClock, X } from "lucide-react";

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

  const unreadCount = notifications.filter((n) => !n.read).length;
  const alarmCount = notifications.filter((n) => n.type === "alarm").length;

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "unread") return !n.read;
    if (activeTab === "alarms") return n.type === "alarm";
    return true;
  });

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const dismissNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const tabs = [
    { key: "all" as const, label: "All", count: notifications.length },
    { key: "unread" as const, label: "Unread", count: unreadCount },
    { key: "alarms" as const, label: "Alarms", count: alarmCount },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
          <p className="text-sm text-muted-foreground mt-1">Stay updated with your alerts and insights.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setNotifications([...allNotifications])}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button size="sm" onClick={markAllRead} disabled={unreadCount === 0}>
            <CheckCheck className="w-4 h-4 mr-2" />
            Mark All Read
          </Button>
        </div>
      </div>

      <div className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            {tab.label}
            <span className={`ml-2 px-1.5 py-0.5 rounded text-xs ${
              activeTab === tab.key ? "bg-primary-foreground/20" : "bg-muted"
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {filteredNotifications.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Bell className="w-12 h-12 text-muted-foreground mb-4 opacity-30" />
            <h3 className="text-lg font-semibold mb-1">All caught up!</h3>
            <p className="text-muted-foreground text-sm">No notifications to show here.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {filteredNotifications.map((notification) => {
            const Icon = (typeIcons[notification.type] as React.ComponentType<{ className?: string }>) || Bell;
            return (
              <div
                key={notification.id}
                className={`rounded-lg border transition-colors cursor-pointer ${
                  notification.escalated
                    ? "border-red-500/20 bg-red-500/5"
                    : "border-border/50 bg-card hover:bg-muted/30"
                } ${notification.read ? "opacity-60" : ""}`}
                onClick={() => markRead(notification.id)}
              >
                <div className="p-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        notification.type === "alarm"
                          ? "bg-red-500/15 text-red-500"
                          : notification.type === "achievement"
                          ? "bg-emerald-500/15 text-emerald-500"
                          : notification.type === "insight"
                          ? "bg-blue-500/15 text-blue-500"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-sm font-medium ${notification.escalated ? "text-red-500" : ""}`}>
                          {notification.title}
                          {!notification.read && (
                            <span className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-primary align-middle" />
                          )}
                        </p>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-muted-foreground">{notification.time}</span>
                          <button
                            onClick={(e) => { e.stopPropagation(); dismissNotification(notification.id); }}
                            className="p-0.5 rounded hover:bg-muted transition-colors"
                          >
                            <X className="w-3.5 h-3.5 text-muted-foreground" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{notification.body}</p>
                      {notification.escalated && (
                        <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-red-500">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>Escalated — requires attention</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
