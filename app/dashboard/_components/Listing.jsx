"use client";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/clerk-react";
import React, { useState, useEffect } from "react";
import EmptyState from "./EmptyState";
import Link from 'next/link'
import Image from 'next/image';

function Listing() {
  const { user } = useUser();
  const [userRoomList, setUserRoomList] = useState([]);

  useEffect(() => {
    if (user) {
      GetUserRoomList();
    }
  }, [user]);

  const GetUserRoomList = async () => {
    try {
      const response = await fetch('/api/get-user-rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: user?.primaryEmailAddress?.emailAddress
        })
      });
      const data = await response.json();
      setUserRoomList(data.rooms || []);
    } catch (error) {
      console.error('Error fetching room list:', error);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="font-bold text-2xl sm:text-3xl text-purple-800 dark:text-purple-300 mb-2">Hello, {user?.fullName}</h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">Welcome to your AI Room Design dashboard</p>
      </div>

      <div className="mb-8">
        <EmptyState />
      </div>
    </div>
  );
}

export default Listing;
