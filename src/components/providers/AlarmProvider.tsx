"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { AlarmModal } from "../ui/alarm-modal";

interface AlarmContextType {
  triggerMissedTask: (taskName: string) => void;
  missedCount: number;
}

const AlarmContext = createContext<AlarmContextType | undefined>(undefined);

export function useAlarm() {
  const context = useContext(AlarmContext);
  if (!context) {
    throw new Error("useAlarm must be used within an AlarmProvider");
  }
  return context;
}

export function AlarmProvider({ children }: { children: React.ReactNode }) {
  const [missedCount, setMissedCount] = useState(0);
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const alarmInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Initialize audio element
    if (typeof window !== "undefined") {
      audioRef.current = new Audio("/sounds/alarm.mp3");
      audioRef.current.loop = true;
    }

    return () => {
      stopAlarm();
    };
  }, []);

  const stopAlarm = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (alarmInterval.current) {
      clearInterval(alarmInterval.current);
      alarmInterval.current = null;
    }
  };

  const startAlarm = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio playback blocked", e));
    }
    // Backup visual/functional alarm every 1 second
    if (!alarmInterval.current) {
      alarmInterval.current = setInterval(() => {
        // Here we could trigger haptic feedback or other aggressive alerts
        console.log("ALARM TRIGGERED!");
      }, 1000);
    }
  };

  const triggerMissedTask = (taskName: string) => {
    setMissedCount((prev) => {
      const newCount = prev + 1;
      setActiveTask(taskName);
      setIsModalOpen(true);

      if (newCount >= 3) {
        startAlarm();
      }

      return newCount;
    });
  };

  const handleAcknowledge = () => {
    setIsModalOpen(false);
    
    // If they were in critical state (>= 3 misses) and acknowledged, reset
    if (missedCount >= 3) {
      setMissedCount(0);
      stopAlarm();
    }
  };

  // Simulation of polling for missed tasks for demonstration purposes
  // In a real app, this would poll an API or check local IndexedDB/State
  useEffect(() => {
    const timer = setInterval(() => {
      // Dummy logic to trigger a missed task for testing the UX
      // We will trigger a missed task every 30 seconds for demo if there's no active task
      // In production, this would be tied to actual task due dates
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  return (
    <AlarmContext.Provider value={{ triggerMissedTask, missedCount }}>
      {children}
      <AlarmModal
        isOpen={isModalOpen}
        onAcknowledge={handleAcknowledge}
        message={`You have missed your task: "${activeTask}". ${
          missedCount >= 3 ? "IMMEDIATE ACTION REQUIRED!" : `Missed ${missedCount} time(s).`
        }`}
        isCritical={missedCount >= 3}
      />
    </AlarmContext.Provider>
  );
}
