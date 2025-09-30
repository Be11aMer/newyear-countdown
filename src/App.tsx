import { useEffect, useState } from "react";
import Countdown from "./Countdown";
import FinalSeconds from "./FinalSeconds";
import Celebration from "./Celebration";

function getNextNewYear(now: Date = new Date()): Date {
    const year = now.getFullYear() + 1;
    return new Date(`January 1, ${year} 00:00:00`);
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function App() {
    const [targetDate, setTargetDate] = useState<Date>(getNextNewYear());
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });
    const [isCelebrating, setIsCelebrating] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            const diff = targetDate.getTime() - now.getTime();

            if (diff <= 0 && !isCelebrating) {
                // Start celebration
                setIsCelebrating(true);

                // After 1 hour → reset to next year's Jan 1 midnight
                setTimeout(() => {
                    const nextYearTarget = getNextNewYear(new Date());
                    setTargetDate(nextYearTarget);
                    setIsCelebrating(false);
                }, 3600 * 1000);
            } else if (diff > 0) {
                setTimeLeft({
                    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((diff / (1000 * 60)) % 60),
                    seconds: Math.floor((diff / 1000) % 60)
                });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate, isCelebrating]);

    if (isCelebrating) {
        return <Celebration />;
    }

    if (
        timeLeft.days === 0 &&
        timeLeft.hours === 0 &&
        timeLeft.minutes === 0 &&
        timeLeft.seconds <= 60
    ) {
        return <FinalSeconds seconds={timeLeft.seconds} />;
    }

    return (
        <div>
            <h1>Countdown Till</h1>
            <div className="year-display">{targetDate.getFullYear()}</div>
            <Countdown timeLeft={timeLeft} />
        </div>
    );
}
