import { useEffect, useRef, useState } from 'preact/hooks';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Switch } from '@/components/ui/switch';
import type {
  AudioTheme,
  AvatarStyle,
  DemonstratorMode,
  StageTheme,
  WorkoutSettings,
} from '../../domain/schema';

export interface GeneralSettingsPanelProps {
  open: boolean;
  settings: WorkoutSettings;
  voiceSupported: boolean;
  onSave: (next: Partial<WorkoutSettings>) => void;
  onClose: () => void;
  onTestBeep: () => void;
  onTestVoice: () => void;
}

export function GeneralSettingsPanel({
  open,
  settings,
  voiceSupported,
  onSave,
  onClose,
  onTestBeep,
  onTestVoice,
}: GeneralSettingsPanelProps) {
  const [workSec, setWorkSec] = useState(settings.workSec);
  const [restSec, setRestSec] = useState(settings.restSec);
  const [rounds, setRounds] = useState(settings.rounds);
  const [includeWarmup, setIncludeWarmup] = useState(settings.includeWarmup);
  const [includeCooldown, setIncludeCooldown] = useState(settings.includeCooldown);
  const [soundEnabled, setSoundEnabled] = useState(settings.soundEnabled);
  const [voiceEnabled, setVoiceEnabled] = useState(settings.voiceEnabled);
  const [tempoTicksEnabled, setTempoTicksEnabled] = useState(Boolean(settings.tempoTicksEnabled));
  const [audioTheme, setAudioTheme] = useState<AudioTheme>(settings.audioTheme ?? 'auto');
  const [demoPace, setDemoPace] = useState<'slow' | 'normal'>(
    settings.demoSpeed < 0.9 ? 'slow' : 'normal',
  );
  const [demonstratorMode, setDemonstratorMode] = useState<DemonstratorMode>(
    settings.demonstratorMode ?? '3d',
  );
  const [avatarStyle, setAvatarStyle] = useState<AvatarStyle>(settings.avatarStyle ?? 'trainer');
  const [stageTheme, setStageTheme] = useState<StageTheme>(settings.stageTheme ?? 'terrace');

  const lastSyncedRef = useRef({ open, settings });

  useEffect(() => {
    const prev = lastSyncedRef.current;
    lastSyncedRef.current = { open, settings };
    if (!open) return;
    if (prev.open === open && prev.settings === settings) return;
    setWorkSec(settings.workSec);
    setRestSec(settings.restSec);
    setRounds(settings.rounds);
    setIncludeWarmup(settings.includeWarmup);
    setIncludeCooldown(settings.includeCooldown);
    setSoundEnabled(settings.soundEnabled);
    setVoiceEnabled(settings.voiceEnabled);
    setTempoTicksEnabled(Boolean(settings.tempoTicksEnabled));
    setAudioTheme(settings.audioTheme ?? 'auto');
    setDemoPace(settings.demoSpeed < 0.9 ? 'slow' : 'normal');
    setDemonstratorMode(settings.demonstratorMode ?? '3d');
    setAvatarStyle(settings.avatarStyle ?? 'trainer');
    setStageTheme(settings.stageTheme ?? 'terrace');
  }, [open, settings]);

  const handleSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    onSave({
      workSec: Math.min(300, Math.max(10, Math.round(workSec) || 40)),
      restSec: Math.min(180, Math.max(5, Math.round(restSec) || 20)),
      rounds: Math.min(12, Math.max(1, Math.round(rounds) || 3)),
      includeWarmup,
      includeCooldown,
      soundEnabled,
      voiceEnabled,
      tempoTicksEnabled,
      audioTheme,
      demoSpeed: demoPace === 'slow' ? 0.65 : 1,
      demonstratorMode,
      avatarStyle,
      stageTheme,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} class="space-y-4">
      {/* Group 1: Circuit Intervals */}
      <section class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <h3 class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Circuit Intervals
        </h3>
        <div class="grid grid-cols-3 gap-2 sm:gap-3">
          <div class="min-w-0">
            <label for="set-work" class="block text-[11px] font-semibold text-slate-300 mb-1">
              Work (sec)
            </label>
            <input
              id="set-work"
              type="number"
              min="10"
              max="300"
              value={workSec}
              onInput={(e) => setWorkSec(Number((e.target as HTMLInputElement).value))}
              class="w-full px-2.5 sm:px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono font-bold text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div class="min-w-0">
            <label for="set-rest" class="block text-[11px] font-semibold text-slate-300 mb-1">
              Rest (sec)
            </label>
            <input
              id="set-rest"
              type="number"
              min="5"
              max="180"
              value={restSec}
              onInput={(e) => setRestSec(Number((e.target as HTMLInputElement).value))}
              class="w-full px-2.5 sm:px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono font-bold text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div class="min-w-0">
            <label for="set-rounds" class="block text-[11px] font-semibold text-slate-300 mb-1">
              Rounds
            </label>
            <input
              id="set-rounds"
              type="number"
              min="1"
              max="12"
              value={rounds}
              onInput={(e) => setRounds(Number((e.target as HTMLInputElement).value))}
              class="w-full px-2.5 sm:px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono font-bold text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div class="pt-2 border-t border-slate-800/80 space-y-2.5">
          <div class="flex items-center justify-between gap-3">
            <div class="min-w-0">
              <span id="label-warmup" class="text-xs sm:text-sm font-semibold text-slate-200 block">
                Warm-Up Phase (2 min)
              </span>
              <span class="text-[11px] text-slate-400">
                Bodyweight shoulder mobility & arm circles
              </span>
            </div>
            <Switch
              aria-labelledby="label-warmup"
              checked={includeWarmup}
              onCheckedChange={(checked) => setIncludeWarmup(checked)}
            />
          </div>

          <div class="flex items-center justify-between gap-3">
            <div class="min-w-0">
              <span
                id="label-cooldown"
                class="text-xs sm:text-sm font-semibold text-slate-200 block"
              >
                Cool-Down Stretch (1 min)
              </span>
              <span class="text-[11px] text-slate-400">Upper body recovery stretch</span>
            </div>
            <Switch
              aria-labelledby="label-cooldown"
              checked={includeCooldown}
              onCheckedChange={(checked) => setIncludeCooldown(checked)}
            />
          </div>
        </div>
      </section>

      {/* Group 2: Audio & Voice Coaching */}
      <section class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Audio & Voice Coaching
          </h3>
          <div class="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onTestBeep}
              class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-semibold text-emerald-400 whitespace-nowrap transition"
            >
              Test Beeps
            </button>
            {voiceSupported && (
              <button
                type="button"
                onClick={onTestVoice}
                class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-semibold text-sky-400 whitespace-nowrap transition"
              >
                Test Voice
              </button>
            )}
          </div>
        </div>

        <div class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <span id="label-sound" class="text-xs sm:text-sm font-semibold text-slate-200 block">
              Interval Beeps
            </span>
            <span class="text-[11px] text-slate-400">
              Audio tones for 3-2-1 countdowns & transitions
            </span>
          </div>
          <Switch
            aria-labelledby="label-sound"
            checked={soundEnabled}
            onCheckedChange={(checked) => setSoundEnabled(checked)}
          />
        </div>

        <div class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <span id="label-voice" class="text-xs sm:text-sm font-semibold text-slate-200 block">
              Voice Announcements
            </span>
            <span class="text-[11px] text-slate-400">
              {voiceSupported
                ? 'Spoken exercise names & 3-2-1 countdowns'
                : 'Not supported by this browser'}
            </span>
          </div>
          <Switch
            aria-labelledby="label-voice"
            checked={voiceEnabled}
            disabled={!voiceSupported}
            onCheckedChange={(checked) => setVoiceEnabled(checked)}
          />
        </div>

        <div class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <span
              id="label-tempo-ticks"
              class="text-xs sm:text-sm font-semibold text-slate-200 block"
            >
              Rep-Tempo Metronome Ticks
            </span>
            <span class="text-[11px] text-slate-400">
              Optional gentle pacing pulse every 2s during work intervals
            </span>
          </div>
          <Switch
            aria-labelledby="label-tempo-ticks"
            data-testid="settings-tempo-ticks-switch"
            checked={tempoTicksEnabled}
            onCheckedChange={(checked) => setTempoTicksEnabled(checked)}
          />
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
          <div class="min-w-0">
            <span class="text-xs sm:text-sm font-semibold text-slate-200 block">
              Audio Cue Theme
            </span>
            <span class="text-[11px] text-slate-400">
              Auto uses Classic Beeps for Strength &amp; Soft Chimes for Pilates/Mobility
            </span>
          </div>
          <SegmentedControl
            value={audioTheme}
            onChange={setAudioTheme}
            ariaLabel="Audio cue theme"
            size="sm"
            options={[
              { value: 'auto', label: 'Auto', testId: 'audio-theme-auto' },
              { value: 'classic', label: 'Classic', testId: 'audio-theme-classic' },
              { value: 'chime', label: 'Chimes', testId: 'audio-theme-chime' },
            ]}
          />
        </div>
      </section>

      {/* Group 3: Demo & Display */}
      <section class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
        <h3 class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Demo & Display
        </h3>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="min-w-0">
            <span class="text-xs sm:text-sm font-semibold text-slate-200 block">Demo Pace</span>
            <span class="text-[11px] text-slate-400">Animation speed on the form guide stage</span>
          </div>
          <SegmentedControl<'slow' | 'normal'>
            value={demoPace}
            onChange={setDemoPace}
            ariaLabel="Demo animation pace"
            size="sm"
            options={[
              { value: 'slow', label: 'Slow', testId: 'settings-demo-pace-slow' },
              { value: 'normal', label: 'Normal', testId: 'settings-demo-pace-normal' },
            ]}
          />
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
          <div class="min-w-0">
            <span class="text-xs sm:text-sm font-semibold text-slate-200 block">
              Form Demonstrator
            </span>
            <span class="text-[11px] text-slate-400">
              Interactive 3D mannequin or lightweight 2D silhouette
            </span>
          </div>
          <SegmentedControl<DemonstratorMode>
            value={demonstratorMode}
            onChange={setDemonstratorMode}
            ariaLabel="Demonstrator view mode"
            size="sm"
            options={[
              { value: '3d', label: '3D', testId: 'demonstrator-mode-3d' },
              { value: '2d', label: '2D', testId: 'demonstrator-mode-2d' },
            ]}
          />
        </div>

        {demonstratorMode === '3d' && (
          <>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
              <div class="min-w-0">
                <span class="text-xs sm:text-sm font-semibold text-slate-200 block">3D Model</span>
                <span class="text-[11px] text-slate-400">
                  Realistic 3D trainer or color-coded Muscle Map mannequin
                </span>
              </div>
              <SegmentedControl<AvatarStyle>
                value={avatarStyle}
                onChange={setAvatarStyle}
                ariaLabel="3D avatar model style"
                size="sm"
                options={[
                  { value: 'trainer', label: 'Trainer', testId: 'avatar-style-trainer' },
                  { value: 'mannequin', label: 'Muscle Map', testId: 'avatar-style-mannequin' },
                ]}
              />
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
              <div class="min-w-0">
                <span class="text-xs sm:text-sm font-semibold text-slate-200 block">3D Stage</span>
                <span class="text-[11px] text-slate-400">
                  Sunlit outdoor terrace, cozy Zen loft, or classic dark studio
                </span>
              </div>
              <SegmentedControl<StageTheme>
                value={stageTheme}
                onChange={setStageTheme}
                ariaLabel="3D stage environment"
                size="sm"
                options={[
                  { value: 'terrace', label: 'Terrace', testId: 'stage-theme-terrace' },
                  { value: 'zen-loft', label: 'Zen Loft', testId: 'stage-theme-zen-loft' },
                  { value: 'dark', label: 'Dark', testId: 'stage-theme-dark' },
                ]}
              />
            </div>
          </>
        )}
      </section>

      <div class="grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-2 pt-2 border-t border-slate-800">
        <button
          type="button"
          onClick={onClose}
          class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm font-semibold text-slate-300 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs sm:text-sm font-bold text-slate-950 transition"
        >
          Save & Apply
        </button>
      </div>
    </form>
  );
}
