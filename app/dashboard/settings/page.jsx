"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

function Settings() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="font-bold text-2xl sm:text-3xl text-purple-800 dark:text-purple-300 mb-2">Settings</h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">Manage your account and preferences</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-2xl">
        <h3 className="font-semibold text-lg mb-4 dark:text-white">Appearance</h3>
        
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300 text-sm">Choose your preferred theme</p>
          
          <div className="flex gap-4">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              onClick={() => toggleTheme("light")}
              className="flex items-center gap-2"
            >
              <Sun className="h-4 w-4" />
              Light Theme
            </Button>
            
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              onClick={() => toggleTheme("dark")}
              className="flex items-center gap-2"
            >
              <Moon className="h-4 w-4" />
              Dark Theme
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;