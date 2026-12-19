export default function DateFromInstant({ instant }: { instant: string }) {
    const date = new Date(instant);

    const formattedDate = Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    }).format(date);
    return <p className="shrink-0 text-sm text-gray-500">{formattedDate}</p>;
}