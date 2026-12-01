import type { HintCardProps } from "../types";

function HintCard({ hint, isRevealed, isNext, onReveal }: HintCardProps)
{
    const isAnswer = hint.icon === "✅";

    return (
        <div className={`hint-card ${isRevealed ? "revealed" : ""} ${isAnswer ? "answer" : ""}`}>
            <div className="hint-card-top">
                <span className="hint-icon">{hint.icon}</span>
                <h3>{hint.label}</h3>
            </div>

            {isRevealed ? (
                <p className="hint-text">{hint.text}</p>
            ) : (
                <button onClick={onReveal} disabled={!isNext}>
                    {isNext ? (isAnswer ? "Show the answer" : "Reveal hint") : "Locked"}
                </button>
            )}
        </div>
    );
}

export default HintCard;
