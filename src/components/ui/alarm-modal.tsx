"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { Button } from "./button";

interface AlarmModalProps {
  isOpen: boolean;
  onAcknowledge: () => void;
  message: string;
  isCritical?: boolean;
}

export function AlarmModal({ isOpen, onAcknowledge, message, isCritical = false }: AlarmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 pointer-events-auto ${isCritical ? 'bg-red-950/80' : 'bg-background/80 backdrop-blur-sm'}`}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              y: 0,
              // Shake effect if critical
              x: isCritical ? [0, -10, 10, -10, 10, 0] : 0 
            }}
            transition={{ 
              type: "spring", 
              damping: 20, 
              stiffness: 300,
              x: { duration: 0.4, repeat: Infinity, repeatType: "mirror", repeatDelay: 1 }
            }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            className={`relative z-10 w-full max-w-md p-8 rounded-2xl shadow-2xl pointer-events-auto border-2 ${
              isCritical ? 'bg-red-900 border-red-500 text-white' : 'bg-card border-border'
            }`}
          >
            <div className="flex flex-col items-center text-center space-y-6">
              <div className={`p-4 rounded-full ${isCritical ? 'bg-red-500/20' : 'bg-primary/10'}`}>
                <AlertTriangle className={`w-12 h-12 ${isCritical ? 'text-red-400' : 'text-primary'}`} />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">
                  {isCritical ? "CRITICAL ALERT" : "Attention Required"}
                </h2>
                <p className={`text-sm ${isCritical ? 'text-red-200' : 'text-muted-foreground'}`}>
                  {message}
                </p>
              </div>

              <Button 
                onClick={onAcknowledge}
                size="lg"
                variant={isCritical ? "destructive" : "default"}
                className={`w-full font-bold text-lg h-14 ${isCritical ? 'bg-red-600 hover:bg-red-500 text-white animate-pulse' : ''}`}
              >
                ACKNOWLEDGE
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
