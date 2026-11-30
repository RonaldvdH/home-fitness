/**
 * Encapsulated Workout Space & Weekly Plan store actions.
 * Keeps `workoutStore.ts` lean and well below the 500-line module ceiling (ADR-0007).
 */

import { updatePlannedDay as applyPlannedDayPatch, type PlannedDayPatch } from '../domain/planner';
import type { AppDataV4, Weekday, WeeklyPlan, WorkoutSpace, WorkoutStyle } from '../domain/schema';
import {
  getActiveSpace,
  removeSpaceFromData,
  upsertSpaceInData,
  type IdGenerator,
  type SpaceFormInput,
} from './mutations';
import type { ToastQueue } from './toastQueue';

export interface PlanSpaceActionContext {
  getData: () => AppDataV4;
  setData: (next: AppDataV4, nextActiveSpace?: WorkoutSpace) => void;
  onStyleChanged: (style: WorkoutStyle) => void;
  persistAndNotify: () => void;
  createId: IdGenerator;
  now: () => number;
  toastQueue: ToastQueue;
}

export function createPlanSpaceActions(ctx: PlanSpaceActionContext) {
  return {
    selectSpace(spaceId: string) {
      const data = ctx.getData();
      const target = data.spaces.find((s) => s.id === spaceId);
      if (!target || target.id === data.activeSpaceId) return;
      ctx.setData({ ...data, activeSpaceId: target.id }, target);
      ctx.persistAndNotify();
    },

    setPreferredStyle(style: WorkoutStyle) {
      const data = ctx.getData();
      if ((data.preferredStyle ?? 'strength') === style) return;
      ctx.setData({ ...data, preferredStyle: style });
      ctx.onStyleChanged(style);
      ctx.persistAndNotify();
    },

    saveSpace(input: SpaceFormInput): WorkoutSpace | null {
      const res = upsertSpaceInData(ctx.getData(), input, ctx.createId);
      if (!res) {
        ctx.toastQueue.push('Please enter a name for your workout space.', 'error');
        return null;
      }
      ctx.setData(res.nextData, res.space);
      ctx.persistAndNotify();
      const msg = res.isUpdate
        ? `Updated "${res.space.name}".`
        : `Added "${res.space.name}" space.`;
      ctx.toastQueue.push(msg, 'success');
      return res.space;
    },

    deleteSpace(spaceId: string) {
      const data = ctx.getData();
      if (data.spaces.length <= 1) {
        ctx.toastQueue.push('Keep at least one workout space.', 'error');
        return;
      }
      const res = removeSpaceFromData(data, spaceId);
      if (!res) return;
      ctx.setData(res.nextData, getActiveSpace(res.nextData));
      ctx.persistAndNotify();
      ctx.toastQueue.push(`Removed "${res.removed.name}" space.`);
    },

    setWeeklyPlan(plan: WeeklyPlan) {
      ctx.setData({ ...ctx.getData(), weeklyPlan: plan });
      ctx.persistAndNotify();
      ctx.toastQueue.push(`Weekly plan saved (${plan.days.length} days/week).`, 'success');
    },

    updatePlannedDay(weekday: Weekday, patch: PlannedDayPatch) {
      const data = ctx.getData();
      if (!data.weeklyPlan) return;
      const nextPlan = applyPlannedDayPatch(
        data.weeklyPlan,
        weekday,
        patch,
        new Date(ctx.now()).toISOString(),
      );
      if (nextPlan === data.weeklyPlan) return;
      ctx.setData({ ...data, weeklyPlan: nextPlan });
      ctx.persistAndNotify();
    },

    clearWeeklyPlan() {
      const data = ctx.getData();
      if (!data.weeklyPlan) return;
      const { weeklyPlan: _removed, ...rest } = data;
      ctx.setData(rest);
      ctx.persistAndNotify();
      ctx.toastQueue.push('Weekly plan cleared.');
    },
  };
}
