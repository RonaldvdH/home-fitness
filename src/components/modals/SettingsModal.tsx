import { useEffect, useRef, useState } from 'preact/hooks';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { WorkoutSettings, WorkoutSpace } from '../../domain/schema';
import { describeUpdateCheckResult, type UpdateCheckResult } from '../../services/pwa';
import type { SpaceFormInput } from '../../state/workoutStore';
import { GeneralSettingsPanel } from '../settings/GeneralSettingsPanel';
import { SpacesPanel } from '../settings/SpacesPanel';
import { ModalDialog } from './ModalDialog';

export type SettingsTab = 'general' | 'spaces' | 'data';

export interface SettingsModalProps {
  open: boolean;
  initialTab?: SettingsTab;
  settings: WorkoutSettings;
  voiceSupported: boolean;
  spaces: readonly WorkoutSpace[];
  activeSpaceId: string;
  onClose: () => void;
  onSave: (next: Partial<WorkoutSettings>) => void;
  onTestBeep: () => void;
  onTestVoice: () => void;
  onSelectSpace: (spaceId: string) => void;
  onSaveSpace: (input: SpaceFormInput) => WorkoutSpace | null;
  onDeleteSpace: (spaceId: string) => void;
  onExportJson: () => void;
  onImportFile: (file: File) => void;
  onRestoreDefaults: () => void;
  updateAvailable?: boolean;
  canInstallApp?: boolean;
  onInstallApp?: () => void;
  onCheckForUpdate?: () => Promise<UpdateCheckResult | null> | void;
  onForceReload?: () => void;
}

export function SettingsModal({
  open,
  initialTab = 'general',
  settings,
  voiceSupported,
  spaces,
  activeSpaceId,
  onClose,
  onSave,
  onTestBeep,
  onTestVoice,
  onSelectSpace,
  onSaveSpace,
  onDeleteSpace,
  onExportJson,
  onImportFile,
  onRestoreDefaults,
  updateAvailable = false,
  canInstallApp = false,
  onInstallApp,
  onCheckForUpdate,
  onForceReload,
}: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>(initialTab);
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updateStatus, setUpdateStatus] = useState<{
    message: string;
    tone: 'success' | 'info';
  } | null>(null);

  const lastSyncedRef = useRef({ open, initialTab });

  useEffect(() => {
    const prev = lastSyncedRef.current;
    lastSyncedRef.current = { open, initialTab };
    if (!open) {
      setCheckingUpdate(false);
      setUpdateStatus(null);
      return;
    }
    if (prev.open !== open || prev.initialTab !== initialTab) {
      setActiveTab(initialTab);
      setUpdateStatus(null);
    }
  }, [open, initialTab]);

  const handleCheckForUpdateClick = async (): Promise<void> => {
    if (!onCheckForUpdate || checkingUpdate) return;
    setCheckingUpdate(true);
    setUpdateStatus(null);
    try {
      const result = await onCheckForUpdate();
      if (result) {
        setUpdateStatus(describeUpdateCheckResult(result));
      }
    } finally {
      setCheckingUpdate(false);
    }
  };

  return (
    <ModalDialog
      open={open}
      title="Settings"
      titleId="modal-settings-heading"
      maxWidthClass="max-w-lg"
      onClose={onClose}
    >
      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          if (value === 'general' || value === 'spaces' || value === 'data') {
            setActiveTab(value);
          }
        }}
      >
        <TabsList aria-label="Settings sections">
          <TabsTrigger value="general">Timer & Audio</TabsTrigger>
          <TabsTrigger value="spaces">Spaces ({spaces.length})</TabsTrigger>
          <TabsTrigger value="data">Data & Backup</TabsTrigger>
        </TabsList>

        {/* Tab 1: Timer, Audio & Display */}
        <TabsContent value="general">
          <GeneralSettingsPanel
            open={open}
            settings={settings}
            voiceSupported={voiceSupported}
            onSave={onSave}
            onClose={onClose}
            onTestBeep={onTestBeep}
            onTestVoice={onTestVoice}
          />
        </TabsContent>

        {/* Tab 2: Workout Spaces */}
        <TabsContent value="spaces">
          <SpacesPanel
            spaces={spaces}
            activeSpaceId={activeSpaceId}
            onSelectSpace={onSelectSpace}
            onSaveSpace={onSaveSpace}
            onDeleteSpace={onDeleteSpace}
            onDone={onClose}
          />
        </TabsContent>

        {/* Tab 3: Data & Backup */}
        <TabsContent value="data">
          <div class="space-y-3.5">
            <section class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
              <h3 class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Backup & Transfer
              </h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Export all routines, Workout Spaces, custom exercises, and session history as a JSON
                file to back up or move to another device.
              </p>
              <div class="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={onExportJson}
                  class="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition"
                >
                  Export JSON
                </button>
                <label class="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 text-center transition cursor-pointer">
                  Import JSON
                  <input
                    type="file"
                    accept=".json,application/json"
                    class="hidden"
                    onChange={(e) => {
                      const input = e.target as HTMLInputElement;
                      const file = input.files?.[0];
                      if (file) onImportFile(file);
                      input.value = '';
                    }}
                  />
                </label>
              </div>
            </section>

            <section class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
              <div class="min-w-0">
                <span class="text-xs sm:text-sm font-semibold text-slate-200 block">
                  Reset Active Routine
                </span>
                <span class="text-[11px] text-slate-400">
                  Restores default exercises without deleting Spaces or history.
                </span>
              </div>
              <button
                type="button"
                onClick={onRestoreDefaults}
                class="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-semibold text-rose-300 shrink-0 transition"
              >
                Reset Defaults
              </button>
            </section>

            <section class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
              <div class="flex items-center justify-between gap-2">
                <span class="text-slate-300 font-semibold">Installed Offline App Version</span>
                <span class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 font-mono font-semibold text-emerald-300">
                  {import.meta.env.VITE_APP_VERSION ?? 'dev'}
                </span>
              </div>
              <p class="text-[11px] text-slate-400 leading-relaxed">
                Check for a newer release or force-refresh the offline app cache without erasing
                your saved routines, Spaces, or history.
              </p>
              {canInstallApp && onInstallApp && (
                <button
                  type="button"
                  data-testid="settings-install-app-btn"
                  onClick={onInstallApp}
                  class="w-full px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-bold text-slate-950 transition"
                >
                  Install App to Home Screen
                </button>
              )}
              <div class="grid grid-cols-2 gap-2 pt-0.5">
                <button
                  type="button"
                  disabled={checkingUpdate}
                  onClick={() => void handleCheckForUpdateClick()}
                  class="px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 disabled:opacity-60 border border-emerald-500/35 text-xs font-semibold text-emerald-300 transition"
                >
                  {checkingUpdate
                    ? 'Checking...'
                    : updateAvailable
                      ? 'Install Update'
                      : 'Check for Update'}
                </button>
                <button
                  type="button"
                  onClick={onForceReload}
                  class="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition"
                >
                  Force Reload App
                </button>
              </div>
              {updateStatus && (
                <p
                  role="status"
                  aria-live="polite"
                  data-testid="update-check-status"
                  class={`px-3 py-2 rounded-xl border text-[11px] font-medium leading-snug ${
                    updateStatus.tone === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                      : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  {updateStatus.message}
                </p>
              )}
            </section>

            <div class="flex justify-end pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
              >
                Done
              </button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </ModalDialog>
  );
}
