"use client";
import { useUser } from "@clerk/clerk-react";
import React, { useState, useEffect } from "react";
import Image from 'next/image';

function Designs() {
  const { user } = useUser();
  const [userRoomList, setUserRoomList] = useState([]);
  const [loading, setLoading] = useState(true);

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
      const sortedRooms = (data.rooms || []).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setUserRoomList(sortedRooms);
    } catch (error) {
      console.error('Error fetching room list:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p>Loading your designs...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="font-bold text-2xl sm:text-3xl text-purple-800 dark:text-purple-300 mb-2">My Designs</h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">View all your AI-generated room designs</p>
      </div>

      {userRoomList?.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg mb-4">No designs found</p>
          <p className="text-gray-400">Create your first AI room design to see it here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {userRoomList.slice(8).map((room, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48 sm:h-56">
                <Image
                  src={room.aiImage}
                  alt="AI Generated Room"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-1 font-medium">{room.roomType}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{room.designType} Style</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                  {new Date(room.createdAt || Date.now()).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Designs;