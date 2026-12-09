const panel =
  'relative h-full min-h-[17.5rem] overflow-hidden rounded-[1.75rem] bg-[#d5dedb] lg:min-h-0';

function SellStage() {
  return (
    <div className={panel}>
      <div className="absolute top-[8%] right-[8%] left-[8%] h-[78%] rounded-[1.25rem] bg-white shadow-[0_0.75rem_2rem_rgb(59_52_46/0.08)]">
        <div className="grid grid-cols-7 gap-2 px-6 pt-16">
          {Array.from({ length: 28 }, (_, index) => (
            <span
              key={index}
              className={
                index % 9 === 4 ? 'h-8 rounded-md bg-[#d9efe4]' : 'h-8 rounded-md bg-[#f3f5f4]'
              }
            />
          ))}
        </div>
      </div>
      <div className="absolute right-[10%] bottom-[7%] h-[58%] w-[34%] rounded-[1.5rem] border-[0.375rem] border-white bg-[#f7f7f5] shadow-[0_1rem_2.25rem_rgb(59_52_46/0.14)]">
        <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-[#e4e8e6]" />
        <div className="mt-4 space-y-2 px-3">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="size-6 shrink-0 rounded-full bg-[#d5dedb]" />
              <span className="h-2 flex-1 rounded-full bg-[#e7ece9]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RowsStage({ tones }: { tones: readonly string[] }) {
  return (
    <div className={panel}>
      <div className="absolute inset-x-[10%] top-[14%] space-y-3">
        {tones.map((tone) => (
          <div key={tone} className="flex items-center gap-4 rounded-2xl bg-white px-4 py-4">
            <span className={`size-10 shrink-0 rounded-xl ${tone}`} />
            <span className="h-2.5 flex-1 rounded-full bg-[#e7ece9]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function InsightsStage() {
  const bars = ['h-[38%]', 'h-[62%]', 'h-[48%]', 'h-[78%]', 'h-[56%]'];
  return (
    <div className={panel}>
      <div className="absolute inset-x-[12%] bottom-[16%] flex h-[58%] items-end gap-3">
        {bars.map((height) => (
          <span key={height} className={`flex-1 rounded-t-xl bg-white ${height}`} />
        ))}
      </div>
    </div>
  );
}

function MarketplaceStage() {
  return (
    <div className={panel}>
      <div className="absolute inset-x-[10%] top-[12%] grid grid-cols-2 gap-3">
        {['bg-[#f7e0ba]', 'bg-[#dbeef0]', 'bg-[#f4c7be]', 'bg-white'].map((tone) => (
          <div key={tone} className={`h-28 rounded-2xl ${tone}`} />
        ))}
      </div>
    </div>
  );
}

export default function TabStage({ id }: { id: string }) {
  if (id === 'sell') return <SellStage />;
  if (id === 'manage') {
    return <RowsStage tones={['bg-[#dbeef0]', 'bg-[#f7e0ba]', 'bg-[#e7ece9]', 'bg-[#f4c7be]']} />;
  }
  if (id === 'customers') {
    return <RowsStage tones={['bg-[#1fa39a]', 'bg-[#d5dedb]', 'bg-[#f7e0ba]']} />;
  }
  if (id === 'payments') {
    return <RowsStage tones={['bg-white', 'bg-[#f4c7be]', 'bg-[#dbeef0]']} />;
  }
  if (id === 'insights') return <InsightsStage />;
  return <MarketplaceStage />;
}
