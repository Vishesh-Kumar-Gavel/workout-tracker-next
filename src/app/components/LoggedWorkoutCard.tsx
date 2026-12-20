import { WorkoutDataResponse } from "../lib/routines"
import DateFromInstant from "./DateFromInstant"
import Duration from "./Duration"

export default function LoggedWorkoutCard({workout}:{workout:WorkoutDataResponse}) {

    console.log(workout)
    return <div>
        <h3 className="font-bold min-w-0 truncate text-lg font-semibold">{workout.name}</h3>
        <Duration startInstant={workout.startTime} endInstant={workout.endTime}/>
        <DateFromInstant instant={workout.startTime} />
        <ul>
            {workout.exercisesLogRes.map((e)=>{
                return <div className="mt-2" key={e.id}>
                    <h2>{e.name}</h2>
                    <ul className="">
                        {e.setLogResponseList.map((s)=>{
                        return <li className="p-2" key={s.id}>
                            <span>{s.weight}Kgs</span><span>{s.reps}Reps</span>
                        </li>
                    })}
                    </ul>
                </div>
            })}
        </ul>
    </div>
}