/**
 * Phase cue labels for expanded Dumbbell exercises (Batch 2).
 */

import type { AnimationId } from '../domain/schema';

export const DUMBBELL_PHASE_CUES: Partial<
  Record<
    AnimationId,
    {
      readonly cues: readonly [string, string, string, string];
      readonly breathCues?: readonly [string, string, string, string];
    }
  >
> = {
  'hammer-curl': {
    cues: [
      'Thumbs Up, Elbows Pinned',
      'Curl Smoothly to Shoulders',
      'Squeeze Brachialis & Forearms',
      'Lower Under Full Control',
    ],
  },
  'arnold-press': {
    cues: [
      'Start Palms In at Chest',
      'Open Elbows & Rotate Forward',
      'Press Tall Overhead',
      'Rotate Back Under Control',
    ],
  },
  'db-push-press': {
    cues: [
      'Rack Dumbbells at Shoulders',
      'Quarter-Squat Dip Vertically',
      'Drive Legs & Press Overhead',
      'Lower Smoothly to Shoulders',
    ],
  },
  'floor-fly': {
    cues: [
      'Open Wide With Soft Elbows',
      'Kiss Upper Arms to Mat',
      'Hug Dumbbells Over Chest',
      'Squeeze Pecs at Top',
    ],
  },
  'db-pullover': {
    cues: [
      'Hold Dumbbell Over Chest',
      'Brace Ribs & Reach Overhead',
      'Feel Full Lat Stretch',
      'Pull Smoothly Back Over Chest',
    ],
  },
  'rear-delt-fly': {
    cues: [
      'Hinge Flat From Hips',
      'Sweep Arms Wide to Shoulders',
      'Squeeze Rear Delts & Upper Back',
      'Lower Slowly Without Swinging',
    ],
  },
  'upright-row': {
    cues: [
      'Hold Close to Thighs',
      'Lead With High Wide Elbows',
      'Pause at Upper Chest',
      'Lower Smoothly Under Control',
    ],
  },
  'db-shrug': {
    cues: [
      'Arms Straight at Sides',
      'Shrug Shoulders Straight Up',
      'Hold Upper Trap Squeeze',
      'Lower Slowly & Relax',
    ],
  },
  'tricep-kickback': {
    cues: [
      'Hinge Flat & Pin Elbows High',
      'Extend Forearms Straight Back',
      'Squeeze Triceps at Lockout',
      'Lower Slowly to 90 Degrees',
    ],
  },
  'skull-crusher': {
    cues: [
      'Lower Dumbbells Beside Temples',
      'Keep Upper Arms Vertical',
      'Extend Straight Up',
      'Squeeze Triceps at Lockout',
    ],
  },
  'single-arm-row': {
    cues: [
      'Brace Core in Split Stance',
      'Row Elbow Toward Hip',
      'Squeeze Lat & Mid-Back',
      'Lower Slowly & Switch Halfway',
    ],
  },
  'renegade-row': {
    cues: [
      'Lock Hips in High Plank',
      'Row Dumbbell to Hip',
      'Plant Smoothly & Brace Core',
      'Alternate Sides Without Sway',
    ],
  },
  'goblet-squat': {
    cues: [
      'Hold Dumbbell Tall at Chest',
      'Sit Hips Deep Between Knees',
      'Keep Chest Upright & Braced',
      'Drive Through Heels to Stand',
    ],
  },
  'sumo-squat': {
    cues: [
      'Set Wide Stance & Turn Toes Out',
      'Lower Hips Straight Down',
      'Press Knees Out Over Toes',
      'Squeeze Glutes & Inner Thighs',
    ],
  },
  'db-front-squat': {
    cues: [
      'Rack Dumbbells High on Shoulders',
      'Keep Elbows Lifted & Chest Tall',
      'Squat Deep With Control',
      'Drive Through Heels to Stand',
    ],
  },
  'db-forward-lunge': {
    cues: [
      'Step Forward With Control',
      'Lower Both Knees to 90°',
      'Keep Chest Tall & Core Braced',
      'Drive Back Through Front Heel',
    ],
  },
  'db-side-lunge': {
    cues: [
      'Shift Hips Back & Sideways',
      'Keep Trailing Leg Straight',
      'Frame Working Thigh Tall',
      'Drive Back Strong to Center',
    ],
  },
  'split-squat': {
    cues: [
      'Drop Hips Straight Down',
      'Hover Back Knee Over Mat',
      'Drive Through Front Heel',
      'Stay Tall & Switch Halfway',
    ],
  },
  'single-leg-rdl': {
    cues: [
      'Hinge Hips & Extend Back Leg',
      'Keep Hips Square to Floor',
      'Stretch Standing Hamstring',
      'Drive Glute Tall & Switch Halfway',
    ],
  },
  'db-calf-raise': {
    cues: [
      'Rise High Onto Balls of Feet',
      'Squeeze Calves at the Top',
      'Keep Ankles Stacked & Tall',
      'Lower Heels With Control',
    ],
  },
  'db-thruster': {
    cues: [
      'Squat Deep in Front Rack',
      'Drive Explosively Through Legs',
      'Press Straight Overhead',
      'Lower Smoothly Into Next Squat',
    ],
  },
  woodchopper: {
    cues: [
      'Load Dumbbell Outside Lower Hip',
      'Sweep Diagonally Across Core',
      'Rotate Tall Past Opposite Shoulder',
      'Control Down & Switch Halfway',
    ],
  },
};
