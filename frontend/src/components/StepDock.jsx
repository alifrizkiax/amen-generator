export default function StepDock({ steps, currentIndex, furthestIndex, onSelect }) {
  const percent = (currentIndex / (steps.length - 1)) * 100;

  return (
    <div className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-5xl px-4 pt-4 sm:px-6">
        <ol className="flex items-center">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentIndex;
            const isDone = index < currentIndex;
            const isReachable = index <= furthestIndex;

            return (
              <li key={step.id} className="flex flex-1 items-center last:flex-none">
                <button
                  type="button"
                  onClick={() => isReachable && onSelect(index)}
                  disabled={!isReachable}
                  className={`flex flex-col items-center gap-1 ${
                    isReachable ? 'cursor-pointer' : 'cursor-not-allowed'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition ${
                      isActive
                        ? 'border-brand bg-brand text-white'
                        : isDone
                        ? 'border-brand bg-brand-light text-brand'
                        : 'border-slate-200 bg-white text-slate-300'
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  <span
                    className={`hidden text-[11px] leading-tight sm:block ${
                      isActive
                        ? 'font-bold text-slate-900'
                        : isReachable
                        ? 'text-slate-500'
                        : 'text-slate-300'
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <span
                    className={`mx-2 h-px flex-1 ${index < currentIndex ? 'bg-brand' : 'bg-slate-200'}`}
                  />
                )}
              </li>
            );
          })}
        </ol>

        <div className="mb-3 mt-3">
          <p className="mb-1 text-xs font-semibold text-slate-500">
            Langkah {currentIndex + 1} dari {steps.length}: {steps[currentIndex].label}
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
