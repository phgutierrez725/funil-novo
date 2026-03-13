export default function ProgressBar({ step }: { step: number }) {
  const percent = (step / 7) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto px-6 mt-4">
      <div className="w-full border border-green-500/20 bg-[#08110d] rounded-sm overflow-hidden">
        <div
          className="h-1.5 bg-green-500"
          style={{ width: `${percent}%` }}
        />

        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-zinc-400 text-sm md:text-base font-semibold">
            Passo {step} de 7
          </span>

          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <span
                key={i}
                className={`w-3 h-3 rounded-full inline-block ${
                  i <= step ? 'bg-green-500' : 'bg-zinc-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
