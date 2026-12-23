'use client'
import { useSearchParams } from "next/navigation"
import Link from "next/link";
import { useEffect, useState } from "react";
import { loadRoutine, Routine,LogWorkoutPayload , logWorkout} from "../lib/routines";
import WeightedExerciseSetsTable from "../components/WeightedExerciseSetsTable";
import { DraftExercise } from "../create-routine/page";
import { buttonVariants } from "../components/Button";
import { DRAFT_EXERCISES_KEY } from "../create-routine/page";
import Stopwatch from "../components/Stopwatch";

function getCurrTime() {
  return Date.now();
}
export default function LogWorkout() {
  const searchParams = useSearchParams();
  const routineId = searchParams.get('routineId');
  const startTime = getCurrTime();
  const [routine, setRoutine] = useState<Routine>();
  const [exercises, setExercises] = useState<DraftExercise[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = sessionStorage.getItem(DRAFT_EXERCISES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error(`Failed to parse ${DRAFT_EXERCISES_KEY} from session storage`, e);
      return [];
    }
  });
  useEffect(() => {
    async function getRoutine(routineId: string) {
      console.log("Fetching Routine with routine id :" + routineId);
      const data = await loadRoutine(routineId);
      setRoutine(data);
      setExercises(data.exercises as DraftExercise[])
    }
    if(routineId)getRoutine(routineId)
  }, [routineId])
  useEffect(() => {
    const updateRoutine = ()=>(setRoutine(prevRoutine => {
      if (prevRoutine)
        return {
          ...prevRoutine,
          exercises: exercises
        }
    }
    ));
    updateRoutine();
  }, [exercises])
  async function handleFinishWorkout(routine : Routine){
    if(!routine) return;

    const payload: LogWorkoutPayload = {
      startTime:  new Date(startTime).toISOString(),
      endTime: new Date().toISOString(),
      name: routine.name,
      workoutRequest: {
        name: routine.name,
        id: Number(routine.id),
        exercises: routine.exercises.map((exercise) => ({
          id: Number(exercise.id),
          name: exercise.name,
          sets: exercise.sets.map((set, index) => ({
            durationSeconds: set.durationSeconds,
            reps: set.reps,
            setId: null,
            setOrder: index,
            timed: set.isTimed,
            weight: set.weight,
            weighted: set.isWeighted,
          })),
        })),
      },
    };

    const result = await logWorkout(payload);

    if (result) {
      // navigate only after a successful response
    }
  }
  return <div>
    {
      routine?
      <div className="flex flex-col w-full">
    <header className="m-2 flex items-center justify-between px-2">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-neutral-50 md:text-xl">
          {routine?.name} Routine
        </h1>
        <div className="flex flex-row gap-2.5">
          <p className="text-xs text-neutral-500 md:text-sm">
            log workout
          </p>
          <div className="text-xs text-neutral-500 md:text-sm">
            <Stopwatch />
          </div>
          <p>

          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href="/workouts"
          className={buttonVariants({ intent: "cancel", size: "medium" })}
        >
          Discard
        </Link>
        <Link
          type="submit"
          href="/workouts"
          onClick={() => {handleFinishWorkout(routine)}}
          className={buttonVariants({ intent: "primary", size: "medium" })}
        >
          Finish
        </Link>
      </div>
    </header>
    <div className="px-4">
      {
        <ul className="divide-y divide-neutral-800 overflow-y-auto rounded-xl border border-neutral-800 bg-neutral-950/40">
          {routine === undefined ? (
            <li className="px-4 py-8 text-center text-sm text-neutral-500">
              No exercises found.
            </li>
          ) : (
            routine.exercises.map((exercise) => {
              const exerciseId = String(exercise.id);
              return (
                <li
                  key={exerciseId}
                  className="flex items-center justify-between gap-3 px-3 py-2.5"
                >
                  <div className="min-w-0 ">
                    <div className="truncate text-sm font-medium text-neutral-100">
                      {exercise.name}
                    </div>
                    <WeightedExerciseSetsTable
                      exercise={exercise as DraftExercise}
                      draftExercises={exercises as DraftExercise[]} setDraftExercises={setExercises} checkMark={true} />

                  </div>
                </li>
              );
            })
          )}
        </ul>
      }
    </div>
  </div>:
  <div>Routine not found</div>
    }
  </div>
}