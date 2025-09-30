
interface FinalSecondsProps {
    seconds: number;
}

export default function FinalSeconds({ seconds }: FinalSecondsProps) {
    return <div className="final-seconds">{seconds}</div>;
}
