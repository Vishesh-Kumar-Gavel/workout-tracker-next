import { DraftExercise } from "../create-routine/page";


const API_URL = "http://localhost:8080/workouts"
export type SetDataResponse = {
  id: number;
  reps: number;
  setOrder: number;
  weight: number;
};

export type ExerciseDataResponse = {
  id: number;
  name: string;
  setLogResponseList: SetDataResponse[];
};

export type WorkoutDataResponse = {
  id: number;
  name: string;
  startTime: string;
  endTime: string;
  exercisesLogRes: ExerciseDataResponse[];
};
type SetObject = {
  reps: number,
  isWeighted: boolean,
  isTimed: boolean,
  weight: number,
  durationSeconds: number
}
export type RoutineExercise = {
  id: string;
  name: string;
  mainMuscle: string;
  equipment: string;
  sets: SetObject[]
};
export type LogWorkoutPayload = {
  startTime: string;
  endTime: string;
  name: string;
  workoutRequest: {
    name: string;
    id: number;
    exercises: Array<{
      id: number;
      name: string;
      sets: Array<{
        durationSeconds: number;
        reps: number;
        setId: number | null;
        setOrder: number;
        timed: boolean;
        weight: number;
        weighted: boolean;
      }>;
    }>;
  };
};
export type Routine = {
  id: string;
  name: string;
  createdAt: string;
  exercises: RoutineExercise[];
};
export async function logWorkout(workoutRequest : LogWorkoutPayload){
  console.log("Inside Routine.ts logWorkout!!");

  try {
    const response = await fetch(`${API_URL}/log`,{
      method : "POST",
      headers :{
        "Content-Type" :"application/json"
      },
      body:JSON.stringify(workoutRequest)
    })

    if(!response.ok){
      const message = await response.text();
      throw new Error(message||`Request failed: ${response.status}`)
    }
    return await response.json();
  } catch (error) {
    console.log("Error logging workout", error);
    return null;
  }
}
export async function loadRoutines(): Promise<Routine[]> {

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Failed to fetch routines!!");
    return await response.json();
  } catch (error) {
    console.log("Error while loading routines:", error);
    return [];
  }
}
export async function loadRoutine(routineId: string): Promise<Routine> {

  try {
    //send a get request with request param as routineID
    const url = new URL(API_URL);
    const params = {
      routineId : routineId
    }
    url.search = new URLSearchParams(params).toString();
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch routine!!");
    return await response.json();
  } catch (error) {
    console.log("Error while loading routines:", error);
    return {name:"",id:"",createdAt:"",exercises:[]};
  }
}
export async function saveRoutine(routine: Omit<Routine, "id" | "createdAt">): Promise<Routine | null> {
  const payload = {
    name: routine.name.trim(),
    exercises: routine.exercises,
  };
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
    if (!response.ok) throw new Error("Failed to save new routine");
    return await response.json();
  } catch (error) {
    console.error("Error saving routine:", error);
    return null;
  }
}

export async function deleteRoutine(id: string): Promise<boolean> {
  let isSuccess: boolean = false;
  try {
    const response = await fetch(API_URL, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      // Spring Boot @RequestBody String expects the raw string payload
      body: JSON.stringify(id),
    });

    isSuccess = await response.json();

    if (isSuccess) {
      console.log('Workout deleted successfully');
    } else {
      console.error('Delete operation returned false');
    }
    return isSuccess;
  } catch (error) {
    console.error('Failed to delete workout:', error);
  }
  return isSuccess;
}
