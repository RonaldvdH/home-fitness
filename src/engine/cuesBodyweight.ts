/**
 * 4-phase rep cues and breath cues for expanded Bodyweight & Floor / Mat animations.
 */

export interface AnimationCueSpec {
  cues: readonly [string, string, string, string];
  breathCues?: readonly [string, string, string, string];
}

export const BODYWEIGHT_ANIMATION_CUES = {
  'knee-pushup': {
    cues: [
      'Stack Straight Line Head to Knees',
      'Lower Chest With 45° Elbows',
      'Brace Core & Glutes Tight',
      'Press Smoothly to Lockout',
    ],
  },
  'diamond-pushup': {
    cues: [
      'Form Diamond Under Sternum',
      'Tuck Elbows Close to Ribs',
      'Lower Chest to Hands Slowly',
      'Lock Out Triceps Strong',
    ],
  },
  'wide-pushup': {
    cues: [
      'Plant Hands Wide Outside Shoulders',
      'Lower Chest Smoothly to Mat',
      'Keep Core & Glutes Locked',
      'Squeeze Outer Chest to Top',
    ],
  },
  'pike-pushup': {
    cues: [
      'Pike Hips High in Inverted V',
      'Lower Head Ahead of Hands',
      'Keep Elbows Tucked 45°',
      'Press Tall Through Shoulders',
    ],
  },
  'archer-pushup': {
    cues: [
      'Wide High Plank',
      'Shift & Lower One Side',
      'Keep Assist Arm Straight',
      'Press Back to Center',
    ],
    breathCues: ['Inhale Lower to Side', 'Pause at Bottom', 'Exhale Press Up', 'Reset Center'],
  },
  'spiderman-pushup': {
    cues: [
      'Strong High Plank',
      'Lower & Drive Knee Wide',
      'Crunch Side Oblique',
      'Press Back to Plank',
    ],
    breathCues: ['Inhale Lower & Drive', 'Hold Oblique Crunch', 'Exhale Press Up', 'Reset Plank'],
  },
  'sphinx-pushup': {
    cues: [
      'Hands Ahead of Shoulders',
      'Lower Elbows to Mat',
      'Keep Elbows Tucked In',
      'Press Straight Through Palms',
    ],
    breathCues: ['Inhale Lower Elbows', 'Tap & Brace Core', 'Exhale Press Triceps', 'Lock Out Top'],
  },
  inchworm: {
    cues: [
      'Hinge & Place Hands',
      'Walk Out to Plank',
      'Controlled Push-Up Dip',
      'Walk Hands Back to Pike',
    ],
    breathCues: ['Inhale Hinge Down', 'Exhale Walk Out', 'Inhale Lower Chest', 'Exhale Walk Back'],
  },
  'commando-plank': {
    cues: [
      'Stable High Plank',
      'Lower to Forearms',
      'Keep Hips Square',
      'Press Back to High Plank',
    ],
    breathCues: ['Inhale Drop Down', 'Brace Core Low', 'Exhale Press Up', 'Lock High Plank'],
  },
  burpee: {
    cues: [
      'Drop & Plant Palms',
      'Kick Back to Plank',
      'Drive Feet Forward',
      'Explode & Reach Overhead',
    ],
    breathCues: ['Inhale Drop Down', 'Exhale Kick Plank', 'Inhale Snap Feet', 'Exhale Jump Up'],
  },
  sprawl: {
    cues: [
      'Athletic Squat Stance',
      'Plant Hands & Kick Back',
      'Lock Tall High Plank',
      'Snap Feet & Stand Tall',
    ],
    breathCues: ['Inhale Drop Hands', 'Exhale Kick Plank', 'Inhale Snap Feet', 'Exhale Rise Ready'],
  },
  'high-knees': {
    cues: [
      'Tall Athletic Posture',
      'Drive Knee to Hip Height',
      'Pump Opposite Arm',
      'Light Quick Foot Strike',
    ],
    breathCues: ['Exhale Drive Knee', 'Stay Tall', 'Inhale Quick Switch', 'Steady Rhythm'],
  },
  'squat-jump': {
    cues: [
      'Load Squat & Swing Arms Back',
      'Explode Up Through Midfoot',
      'Reach Overhead at Peak',
      'Land Soft Into Next Squat',
    ],
    breathCues: ['Inhale Load Squat', 'Exhale Explode Up', 'Soft Quiet Landing', 'Reset Hips'],
  },
  'forward-lunge': {
    cues: [
      'Tall Upright Split Stance',
      'Lower Back Knee with Control',
      'Keep Front Shin Vertical',
      'Drive Through Front Heel',
    ],
    breathCues: ['Inhale Lower Down', 'Hold Bottom Control', 'Exhale Drive Up', 'Reset Tall'],
  },
  'split-lunge': {
    cues: [
      'Deep Athletic Split Lunge',
      'Explode Up & Pump Arms',
      'Keep Torso Tall & Braced',
      'Land Soft Into Next Rep',
    ],
    breathCues: ['Inhale Load Lunge', 'Exhale Explode Up', 'Absorb Softly', 'Stay Balanced'],
  },
  'side-lunge': {
    cues: [
      'Wide Athletic Stance',
      'Sit Back Into Side Lunge',
      'Keep Trailing Leg Straight',
      'Drive Back Up to Center',
    ],
    breathCues: ['Inhale Shift Side', 'Stretch Inner Thigh', 'Exhale Drive Up', 'Reset Tall'],
  },
  'cossack-squat': {
    cues: [
      'Extra-Wide Mobility Stance',
      'Sink Deep Over One Heel',
      'Reach Forward for Balance',
      'Drive Smoothly Back Up',
    ],
    breathCues: ['Inhale Sink Deep', 'Open Hips & Adductors', 'Exhale Press Up', 'Stay Tall'],
  },
  'pistol-squat': {
    cues: [
      'Balance Tall on One Foot',
      'Extend Free Leg Forward',
      'Lower with Full Control',
      'Drive Up Through Midfoot',
    ],
    breathCues: ['Inhale Lower Slow', 'Hold Balance Low', 'Exhale Press Tall', 'Brace Core'],
  },
  'calf-raise': {
    cues: [
      'Stand Tall, Feet Hip-Width',
      'Rise High Onto Balls of Feet',
      'Squeeze Calves at Peak',
      'Lower Heels Slowly Down',
    ],
    breathCues: ['Exhale Rise High', 'Hold Peak Squeeze', 'Inhale Lower Slow', 'Stay Balanced'],
  },
  standup: {
    cues: [
      'Tuck Heels Near Glutes',
      'Swing Arms Forward & Roll Up',
      'Drive Through Planted Feet',
      'Lower Back with Control',
    ],
    breathCues: [
      'Exhale Roll Forward',
      'Drive to Stand Tall',
      'Inhale Lower Squat',
      'Roll Back Smoothly',
    ],
  },
  'single-leg-bridge': {
    cues: [
      'Plant Support Heel Firmly',
      'Lift Hips & Extend Free Leg',
      'Keep Pelvis Level at Top',
      'Lower with Slow Control',
    ],
    breathCues: ['Exhale Bridge & Lift', 'Squeeze Glute Top', 'Inhale Lower Slow', 'Reset Mat'],
  },
  'mountain-climber': {
    cues: [
      'Stack Shoulders Over Wrists',
      'Drive Knee Toward Chest',
      'Keep Hips Low & Level',
      'Extend Back with Rhythm',
    ],
    breathCues: ['Exhale Drive Knee', 'Brace Deep Core', 'Inhale Extend Back', 'Keep Brisk Tempo'],
  },
  situp: {
    cues: [
      'Anchor Feet Flat on Mat',
      'Curl Spine Up Smoothly',
      'Reach Tall Past Knees',
      'Roll Back with Control',
    ],
    breathCues: ['Exhale Curl Up', 'Sit Tall at Top', 'Inhale Lower Slow', 'Brace Core'],
  },
  'bicycle-crunch': {
    cues: [
      'Press Lower Back to Mat',
      'Twist Shoulder to Opposite Knee',
      'Extend Free Leg Long',
      'Pedal with Smooth Control',
    ],
    breathCues: ['Exhale Twist Left', 'Inhale Switch', 'Exhale Twist Right', 'Steady Core Breath'],
  },
  jackknife: {
    cues: [
      'Extend Long in Hollow Hover',
      'Fold Into Crisp V-Up',
      'Reach Hands Toward Shins',
      'Lower Slowly with Control',
    ],
    breathCues: ['Exhale Fold to V', 'Hold Peak Balance', 'Inhale Extend Long', 'Keep Core Tight'],
  },
  'flutter-kicks': {
    cues: [
      'Press Lower Back Flat',
      'Lift Straight Legs Low',
      'Alternate Crisp Scissor Kicks',
      'Keep Core Braced Tightly',
    ],
    breathCues: [
      'Steady Rhythmic Breath',
      'Brace Lower Abs',
      'Exhale Kick Up',
      'Keep Heels Off Mat',
    ],
  },
  'side-plank': {
    cues: [
      'Stack Elbow Under Shoulder',
      'Lift Hips Into Straight Line',
      'Reach Top Arm High',
      'Hold Obliques Braced & Tall',
    ],
    breathCues: ['Inhale Brace', 'Exhale Lift Waist', 'Inhale Stay Tall', 'Exhale Hold Steady'],
  },
  'side-plank-twist': {
    cues: [
      'Reach Top Arm Straight Up',
      'Thread Hand Under Waist',
      'Keep Hips Lifted & Steady',
      'Unwind Chest Back To Sky',
    ],
    breathCues: ['Inhale Reach Tall', 'Exhale Thread Under', 'Inhale Open Chest', 'Exhale Brace'],
  },
  'hollow-hold': {
    cues: [
      'Press Lower Back Into Mat',
      'Reach Arms Long Past Ears',
      'Hover Straight Legs Low',
      'Hold Tension & Breathe Steadily',
    ],
    breathCues: ['Inhale Brace', 'Exhale Press Lumbar', 'Inhale Stay Long', 'Exhale Hold Steady'],
  },
  'bear-crawl': {
    cues: [
      'Hover Knees Just Off Mat',
      'Step Opposite Hand & Foot',
      'Keep Back Flat & Level',
      'Move Slow With Braced Core',
    ],
    breathCues: ['Inhale Set', 'Exhale Step Forward', 'Inhale Stabilize', 'Exhale Step Back'],
  },
  'crab-reach': {
    cues: [
      'Press Heels & Support Palm',
      'Drive Hips Into High Bridge',
      'Reach Top Arm Long Overhead',
      'Lower Hips Back With Control',
    ],
    breathCues: ['Inhale Set', 'Exhale Bridge & Reach', 'Inhale Open Chest', 'Exhale Lower'],
  },
} satisfies Record<string, AnimationCueSpec>;
