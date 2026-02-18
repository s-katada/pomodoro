interface SessionCounterProps {
  completed: number;
  total?: number;
}

export function SessionCounter({ completed, total = 4 }: SessionCounterProps) {
  return (
    <div className="flex gap-2">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`h-2.5 w-2.5 rounded-full transition-colors ${
            i < completed ? "bg-red-400" : "bg-white/20"
          }`}
        />
      ))}
    </div>
  );
}
