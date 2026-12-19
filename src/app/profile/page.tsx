'use client';
import { useEffect, useState } from "react";
const API_URL = "http://localhost:8080"
type WorkoutData = {
    id: number;
    name: string;
    startTime: string;
};
export default function ProfilePage() {
    const [workoutData, setWorkoutData] = useState<WorkoutData[] | null>(null);

    useEffect( () => {
        async function fetchData() {
            try {
                const res = await fetch(`${API_URL}/workouts/log`, {
                    cache: 'no-store', // Optional: forces fresh data on every request
                });
                const data = await res.json();
                setWorkoutData(data);
            } catch (error) {
                console.error('Error fetching profile data:', error);
            }
        }
        fetchData();

    },[]);

    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-4xl font-bold mb-4">Profile Page</h1>
        <p className="text-lg text-gray-600">This is the profile page content.</p>
        <div>
          {workoutData ? (
            <ul>
              {workoutData.map((workout: WorkoutData) => (
                <li key={workout.id}>
                  <h3 className="text-xl font-bold">{workout.name}</h3>
                  <p>{workout.startTime}</p>
                </li>
              ))}</ul>
          ) : (
            <p>No workout data available.</p>
          )}
        </div>
      </div>
    );
}