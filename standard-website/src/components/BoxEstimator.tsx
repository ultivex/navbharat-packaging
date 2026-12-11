import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';

interface BoxEstimatorProps {
  onApplySpecToRfq: (specSummary: string) => void;
}

export function BoxEstimator({ onApplySpecToRfq }: BoxEstimatorProps) {
  const [length, setLength] = useState(450);
  const [width, setWidth] = useState(350);
  const [height, setHeight] = useState(300);
  const [ply, setPly] = useState<'3' | '5' | '7' | '9'>('5');
  const [flute, setFlute] = useState<'A-Flute' | 'B-Flute' | 'AB-BB Dual'>('AB-BB Dual');
  const [boardType, setBoardType] = useState<'Kraft Export' | 'Duplex Printed' | 'Water-Repellent'>('Kraft Export');

  const estimate = useMemo(() => {
    const surfaceAreaSqM = (2 * (length * width + length * height + width * height)) / 1_000_000;
    const plyFactor = ply === '3' ? 450 : ply === '5' ? 780 : ply === '7' ? 1180 : 1620;
    const fluteBonus = flute === 'AB-BB Dual' ? 1.18 : flute === 'A-Flute' ? 1.08 : 1.0;
    const estBoxWeightKg = +(surfaceAreaSqM * (plyFactor / 1000) * 1.12).toFixed(2);
    const estEct = +(
      (ply === '3' ? 5.4 : ply === '5' ? 10.2 : ply === '7' ? 16.5 : 22.8) * fluteBonus
    ).toFixed(1);
    const estBurst = Math.round(
      (ply === '3' ? 15 : ply === '5' ? 26 : ply === '7' ? 38 : 52) *
        (boardType === 'Water-Repellent' ? 1.08 : 1.0)
    );
    const maxSafeLoadKg = Math.round(estEct * 6.2);

    return {
      surfaceAreaSqM: surfaceAreaSqM.toFixed(2),
      estBoxWeightKg,
      estEct,
      estBurst,
      maxSafeLoadKg,
      plyFactor,
    };
  }, [length, width, height, ply, flute, boardType]);

  const handleApply = () => {
    const summary = `${ply}-Ply ${flute} (${boardType}) | ${length}×${width}×${height} mm | Est. ECT ${estimate.estEct} kN/m, BS ${estimate.estBurst} kg/cm²`;
    onApplySpecToRfq(summary);
  };

  return (
    <section
      id="estimator"
      className="py-20 border-y backdrop-blur-md"
      style={{ backgroundColor: 'var(--glass-strong)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
            Engineering Tool
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
            Box Specification &amp; Strength Estimator
          </h2>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
            Estimate Edge Crush Test (ECT), Bursting Strength, and board GSM for your carton dimensions.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div
            className="lg:col-span-7 rounded-xl border p-6 space-y-6"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
          >
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider mb-3" style={{ color: 'var(--muted)' }}>
                Internal Dimensions (mm)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Length (L)', value: length, setter: setLength, min: 150, max: 1200 },
                  { label: 'Width (W)', value: width, setter: setWidth, min: 150, max: 1000 },
                  { label: 'Height (H)', value: height, setter: setHeight, min: 100, max: 1000 },
                ].map((dim) => (
                  <div
                    key={dim.label}
                    className="rounded-lg border p-3"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                  >
                    <div className="text-[11px] mb-1" style={{ color: 'var(--muted)' }}>
                      {dim.label}
                    </div>
                    <input
                      type="number"
                      min={dim.min}
                      max={dim.max}
                      value={dim.value}
                      onChange={(e) => dim.setter(Math.max(dim.min, Math.min(dim.max, Number(e.target.value) || dim.min)))}
                      className="w-full bg-transparent text-lg font-mono font-semibold focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider mb-2.5" style={{ color: 'var(--muted)' }}>
                  Ply Structure
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['3', '5', '7', '9'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPly(p)}
                      className="py-2 rounded-lg font-mono text-xs font-semibold border transition-all cursor-pointer"
                      style={{
                        backgroundColor: ply === p ? 'var(--accent)' : 'var(--surface)',
                        color: ply === p ? 'var(--accent-fg)' : 'var(--text)',
                        borderColor: ply === p ? 'var(--accent)' : 'var(--border)',
                      }}
                    >
                      {p}-Ply
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider mb-2.5" style={{ color: 'var(--muted)' }}>
                  Flute Profile
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['A-Flute', 'B-Flute', 'AB-BB Dual'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFlute(f)}
                      className="py-2 px-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer"
                      style={{
                        backgroundColor: flute === f ? 'var(--accent)' : 'var(--surface)',
                        color: flute === f ? 'var(--accent-fg)' : 'var(--text)',
                        borderColor: flute === f ? 'var(--accent)' : 'var(--border)',
                      }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider mb-2.5" style={{ color: 'var(--muted)' }}>
                Liner Grade
              </label>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {(['Kraft Export', 'Duplex Printed', 'Water-Repellent'] as const).map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => setBoardType(grade)}
                    className="py-2.5 px-3 rounded-lg text-xs font-medium border text-left transition-all cursor-pointer"
                    style={{
                      backgroundColor: boardType === grade ? 'var(--accent)' : 'var(--surface)',
                      color: boardType === grade ? 'var(--accent-fg)' : 'var(--text)',
                      borderColor: boardType === grade ? 'var(--accent)' : 'var(--border)',
                    }}
                  >
                    {grade}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Output */}
          <div
            className="lg:col-span-5 rounded-xl border p-6 space-y-5"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="font-display font-semibold text-base">Estimated Lab Spec</span>
              <span className="text-[11px] font-mono" style={{ color: 'var(--muted)' }}>
                ISO 9001:2015
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Edge Crush (ECT)', val: `${estimate.estEct} kN/m` },
                { label: 'Bursting Strength', val: `${estimate.estBurst} kg/cm²` },
                { label: 'Nominal GSM', val: `${estimate.plyFactor} g/m²` },
                { label: 'Est. Box Weight', val: `${estimate.estBoxWeightKg} kg` },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border p-3.5"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                    {m.label}
                  </div>
                  <div className="text-lg font-mono font-semibold mt-0.5">{m.val}</div>
                </div>
              ))}
            </div>

            <div
              className="rounded-lg border p-3.5 text-xs flex items-center justify-between"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
            >
              <span style={{ color: 'var(--muted)' }}>Max Safe Stack Load ({estimate.surfaceAreaSqM} m²/box):</span>
              <span className="font-mono font-semibold">{estimate.maxSafeLoadKg} kg</span>
            </div>

            <button
              type="button"
              onClick={handleApply}
              className="w-full py-3 px-4 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
            >
              Use Spec in Quote Request
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
