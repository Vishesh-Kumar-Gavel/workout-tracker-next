'use client';
import { useEffect, useState } from "react";
import WorkoutSkeleton from "../components/WorkoutSkeleton";
import DateFromInstant from "../components/DateFromInstant";
import {WorkoutDataResponse} from "../lib/routines"
import Duration from "../components/Duration"
import LoggedWorkoutCard from "../components/LoggedWorkoutCard";
const API_URL = "http://localhost:8080"

export default function ProfilePage() {
    const [workoutData, setWorkoutData] = useState<WorkoutDataResponse[] | null>(null);
    const [loading, setLoading] = useState(true);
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
            finally {
                setLoading(false);
            }
        }
        fetchData();

    },[]);

    return (
      <div className="flex flex-col w-full min-h-screen">
      <header className="m-2 flex flex-col px-2">
        <h1 className="text-4xl font-bold">Profile Page</h1>
        <p className="text-lg text-gray-600">This is the profile page content.</p>
      </header>
      <div className="flex flex-col items-left justify-start  m-2 p-2">
        
        <div className="py-2">
          {loading?<WorkoutSkeleton />:workoutData ? (
          <ul>
            {workoutData.map((workout: WorkoutDataResponse) => (
              <li key={workout.id} className="flex min-h-14 items-center justify-between gap-4 rounded-lg border px-4 py-3">
                <LoggedWorkoutCard workout={workout}/>

              </li>
            ))}</ul>
        ) : (
          <p>No workout data available.</p>
        )}
      </div>
      </div>
      </div>
      
    );
}