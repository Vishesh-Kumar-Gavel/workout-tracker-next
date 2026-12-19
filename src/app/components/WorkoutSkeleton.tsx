export default function WorkoutSkeleton() {
    return (
        <div className="w-full animate-pulse space-y-3">
            {[1, 2, 3, 4].map((item) => (
                <div
                    key={item}
                    className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                >
                    {/* Workout name placeholder */}
                    <div className="h-5 w-32 rounded bg-gray-200" />

                    {/* Workout date placeholder */}
                    <div className="h-4 w-28 rounded bg-gray-200" />
                </div>
            ))}
        </div>
    );
}
