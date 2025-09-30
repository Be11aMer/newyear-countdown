interface CountdownProps {
    timeLeft: {
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
    };
}

export default function Countdown({ timeLeft }: CountdownProps) {
    return (
        <div className="countdown-container">
            {Object.entries(timeLeft).map(([label, value]) => (
                <div key={label} className="countdown-card">
                    <span className="countdown-value">{value.toString().padStart(2, "0")}</span>
                    <span className="countdown-label">{label.toUpperCase()}</span>
                </div>
            ))}
        </div>
    );
}
