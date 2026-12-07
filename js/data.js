// The six training days, in the same order as the gym card.
// Days 1, 4, 5 and 6 follow the card; Days 2 and 3 use a standard routine.
export const DAYS = [
  {
    id: 1,
    name: 'Chest',
    focus: 'Chest & Triceps',
    exercises: ['db-incline-press', 'db-bench-press', 'pec-dec-fly', 'mc-chest-press', 'cable-push-down', 'cable-overhead-extension'],
  },
  {
    id: 2,
    name: 'Back',
    focus: 'Back & Rear Delts',
    exercises: ['lat-pulldown', 'seated-cable-row', 'barbell-row', 'db-one-arm-row', 'face-pull', 'back-extension'],
  },
  {
    id: 3,
    name: 'Shoulder',
    focus: 'Shoulders & Traps',
    exercises: ['db-shoulder-press', 'mc-shoulder-press', 'db-lateral-raise', 'db-front-raise', 'reverse-pec-dec', 'db-shrug'],
  },
  {
    id: 4,
    name: 'Legs',
    focus: 'Quads, Glutes, Calf & Hams',
    exercises: ['squat', 'walking-lunge', 'leg-press', 'leg-extension', 'leg-curl', 'calf-raise'],
  },
  {
    id: 5,
    name: 'Arms',
    focus: 'Biceps & Triceps',
    exercises: ['cable-bicep-curl', 'mc-preacher-curl', 'cable-reverse-curl', 'db-double-arm-extension', 'cable-push-down', 'skull-crusher'],
  },
  {
    id: 6,
    name: 'Core',
    focus: 'Abs & Core',
    exercises: ['warm-up', 'plank', 'leg-raise', 'russian-twist', 'mountain-climber', 'side-plank'],
  },
]

// type: 'weight' = kg + reps, 'reps' = reps only, 'time' = duration (unit says sec or min)
// tips: how to do it right. avoid: the most common mistake.
// demo: folder of this exercise's photos in free-exercise-db (see media.js).
export const EXERCISES = {
  // ---------- Chest ----------
  'db-incline-press': {
    name: 'D/B Incline Press',
    demo: 'Incline_Dumbbell_Press',
    type: 'weight',
    tips: [
      'Set the bench to 30–45°. Feet flat, shoulder blades squeezed back and down.',
      'Lower the dumbbells to the upper chest with elbows about 45° from your body.',
      'Press up and slightly in, stopping just short of locking the elbows.',
    ],
    avoid: 'Setting the bench too steep, which turns it into a shoulder press.',
  },
  'db-bench-press': {
    name: 'D/B Bench Press',
    demo: 'Dumbbell_Bench_Press',
    type: 'weight',
    tips: [
      'Lie flat with feet planted and a small natural arch in the lower back.',
      'Lower slowly until the dumbbells are level with your chest.',
      'Press up in a slight arc so the dumbbells finish over your shoulders.',
    ],
    avoid: 'Flaring the elbows straight out to the sides or bouncing at the bottom.',
  },
  'pec-dec-fly': {
    name: 'Pec-Dec Fly',
    demo: 'Butterfly',
    type: 'weight',
    tips: [
      'Adjust the seat so the handles are at chest height.',
      'Keep a soft bend in the elbows and bring the arms together in a hugging motion.',
      'Squeeze the chest for a second, then open slowly under control.',
    ],
    avoid: 'Letting the weight pull your arms far behind your shoulders.',
  },
  'mc-chest-press': {
    name: 'M/C Chest Press',
    demo: 'Leverage_Chest_Press',
    type: 'weight',
    tips: [
      'Set the seat so the handles line up with the middle of your chest.',
      'Keep your back and head against the pad and your shoulders down.',
      'Push forward smoothly and return slowly without letting the plates touch.',
    ],
    avoid: 'Shrugging the shoulders forward off the pad as you push.',
  },
  'cable-push-down': {
    name: 'Cable Push Down',
    demo: 'Triceps_Pushdown',
    type: 'weight',
    tips: [
      'Stand tall, lean forward slightly and pin your elbows to your sides.',
      'Push the bar down until your arms are straight and squeeze the triceps.',
      'Let the bar rise only until your forearms are just above parallel.',
    ],
    avoid: 'Letting the elbows drift forward or using your body weight to push.',
  },
  'cable-overhead-extension': {
    name: 'Cable Overhead Extension',
    demo: 'Cable_Rope_Overhead_Triceps_Extension',
    type: 'weight',
    tips: [
      'Face away from the cable with the rope behind your head and a staggered stance.',
      'Keep the elbows pointing forward and close to your head.',
      'Straighten the arms fully, then lower slowly for a deep triceps stretch.',
    ],
    avoid: 'Arching the lower back or letting the elbows flare wide.',
  },

  // ---------- Back ----------
  'lat-pulldown': {
    name: 'Lat Pulldown',
    demo: 'Wide-Grip_Lat_Pulldown',
    type: 'weight',
    tips: [
      'Grip slightly wider than shoulders and lock your thighs under the pad.',
      'Lean back a little and pull the bar to your upper chest, leading with the elbows.',
      'Return slowly until the arms are straight and the lats are stretched.',
    ],
    avoid: 'Pulling the bar behind the neck or swinging the body to move the weight.',
  },
  'seated-cable-row': {
    name: 'Seated Cable Row',
    demo: 'Seated_Cable_Rows',
    type: 'weight',
    tips: [
      'Sit tall with a slight bend in the knees and your chest up.',
      'Pull the handle to your lower ribs and squeeze the shoulder blades together.',
      'Let the arms extend fully without rounding your back.',
    ],
    avoid: 'Rocking back and forth to generate momentum.',
  },
  'barbell-row': {
    name: 'Bent-Over Barbell Row',
    demo: 'Bent_Over_Barbell_Row',
    type: 'weight',
    tips: [
      'Hinge at the hips with a flat back, torso at about 45°.',
      'Pull the bar to your belly button, keeping the elbows close.',
      'Lower under control and keep your core braced the whole time.',
    ],
    avoid: 'Rounding the lower back or jerking the bar up with your hips.',
  },
  'db-one-arm-row': {
    name: 'One-Arm D/B Row',
    demo: 'One-Arm_Dumbbell_Row',
    type: 'weight',
    tips: [
      'Put one knee and hand on a bench and keep your back flat.',
      'Pull the dumbbell toward your hip, not straight up to the shoulder.',
      'Pause at the top, then lower until the arm is fully straight.',
    ],
    avoid: 'Twisting the torso open to lift a heavier weight.',
  },
  'face-pull': {
    name: 'Face Pull',
    demo: 'Face_Pull',
    type: 'weight',
    tips: [
      'Set the rope at upper-chest to face height and step back.',
      'Pull the rope toward your face, spreading the ends apart with elbows high.',
      'Squeeze the rear shoulders, then return slowly.',
    ],
    avoid: 'Using too much weight and leaning back to pull it.',
  },
  'back-extension': {
    name: 'Back Extension',
    demo: 'Hyperextensions_Back_Extensions',
    type: 'reps',
    tips: [
      'Set the pad just below your hip bones so you can bend freely.',
      'Lower with a straight back, then rise until your body forms a straight line.',
      'Squeeze the glutes at the top and move slowly.',
    ],
    avoid: 'Over-arching past a straight line at the top.',
  },

  // ---------- Shoulder ----------
  'db-shoulder-press': {
    name: 'D/B Shoulder Press',
    demo: 'Dumbbell_Shoulder_Press',
    type: 'weight',
    tips: [
      'Sit with back support and hold the dumbbells at ear level, palms forward.',
      'Press straight up until the arms are nearly locked.',
      'Lower slowly until your elbows are just below shoulder height.',
    ],
    avoid: 'Arching the lower back away from the pad.',
  },
  'mc-shoulder-press': {
    name: 'M/C Shoulder Press',
    demo: 'Machine_Shoulder_Military_Press',
    type: 'weight',
    tips: [
      'Set the seat so the handles start at about shoulder height.',
      'Keep your back flat against the pad and brace your core.',
      'Press up smoothly and lower with control.',
    ],
    avoid: 'Locking the elbows hard at the top.',
  },
  'db-lateral-raise': {
    name: 'D/B Lateral Raise',
    demo: 'Side_Lateral_Raise',
    type: 'weight',
    tips: [
      'Stand tall with a slight bend in the elbows.',
      'Raise the arms out to the sides until they reach shoulder height.',
      'Lead with the elbows and lower slowly over 2–3 seconds.',
    ],
    avoid: 'Swinging the weights up or raising above shoulder height.',
  },
  'db-front-raise': {
    name: 'D/B Front Raise',
    demo: 'Front_Dumbbell_Raise',
    type: 'weight',
    tips: [
      'Hold the dumbbells in front of your thighs, palms facing you.',
      'Raise one or both arms forward to shoulder height.',
      'Keep the torso still and lower slowly.',
    ],
    avoid: 'Leaning back to throw the weight up.',
  },
  'reverse-pec-dec': {
    name: 'Reverse Pec-Dec Fly',
    demo: 'Reverse_Machine_Flyes',
    type: 'weight',
    tips: [
      'Face the machine with your chest on the pad and handles at shoulder height.',
      'Open the arms back in a wide arc with a soft bend in the elbows.',
      'Squeeze the rear shoulders, then return slowly.',
    ],
    avoid: 'Pulling with the hands and bending the elbows like a row.',
  },
  'db-shrug': {
    name: 'D/B Shrug',
    demo: 'Dumbbell_Shrug',
    type: 'weight',
    tips: [
      'Stand tall with the dumbbells at your sides and arms straight.',
      'Lift the shoulders straight up toward your ears.',
      'Hold for a second at the top, then lower slowly.',
    ],
    avoid: 'Rolling the shoulders in circles.',
  },

  // ---------- Legs ----------
  squat: {
    name: 'Squats',
    demo: 'Barbell_Squat',
    type: 'weight',
    tips: [
      'Feet shoulder-width apart, toes slightly out, chest up and core braced.',
      'Sit back and down until your thighs are at least parallel to the floor.',
      'Drive up through the whole foot, keeping knees in line with toes.',
    ],
    avoid: 'Letting the knees cave inward or the heels lift off the floor.',
  },
  'walking-lunge': {
    name: 'Walking Lunges',
    demo: 'Dumbbell_Lunges',
    type: 'weight',
    tips: [
      'Take a long step and lower until both knees are at about 90°.',
      'Keep your torso upright and the front knee over the ankle.',
      'Push through the front heel to step into the next lunge.',
    ],
    avoid: 'Taking short steps so the front knee shoots far past the toes.',
  },
  'leg-press': {
    name: 'Leg Press',
    demo: 'Leg_Press',
    type: 'weight',
    tips: [
      'Place your feet shoulder-width apart in the middle of the platform.',
      'Lower until the knees are at about 90° with your lower back on the pad.',
      'Push through the heels and stop just before the knees lock.',
    ],
    avoid: 'Locking the knees at the top or letting the hips lift off the seat.',
  },
  'leg-extension': {
    name: 'Leg Extension',
    demo: 'Leg_Extensions',
    type: 'weight',
    tips: [
      'Line up your knees with the machine pivot and set the pad above the ankles.',
      'Straighten the legs and squeeze the quads for a second.',
      'Lower slowly — do not let the weight drop.',
    ],
    avoid: 'Kicking the weight up fast with momentum.',
  },
  'leg-curl': {
    name: 'Leg Curl',
    demo: 'Lying_Leg_Curls',
    type: 'weight',
    tips: [
      'Set the pad just above your heels and keep your hips pressed down.',
      'Curl the pad toward your glutes as far as you can.',
      'Lower slowly over 2–3 seconds.',
    ],
    avoid: 'Lifting the hips off the pad to help the weight up.',
  },
  'calf-raise': {
    name: 'Calf Raise',
    demo: 'Standing_Calf_Raises',
    type: 'weight',
    tips: [
      'Stand with the balls of your feet on the edge and heels hanging off.',
      'Rise as high as you can and pause at the top.',
      'Lower the heels below the edge for a full stretch.',
    ],
    avoid: 'Bouncing quickly through short, half reps.',
  },

  // ---------- Arms ----------
  'cable-bicep-curl': {
    name: 'Cable Bicep Curl',
    demo: 'Standing_Biceps_Cable_Curl',
    type: 'weight',
    tips: [
      'Stand tall facing the low pulley with elbows pinned to your sides.',
      'Curl the bar up to shoulder height and squeeze the biceps.',
      'Lower all the way down under control.',
    ],
    avoid: 'Swinging the body or letting the elbows move forward.',
  },
  'mc-preacher-curl': {
    name: 'M/C Preacher Curl',
    demo: 'Machine_Preacher_Curls',
    type: 'weight',
    tips: [
      'Set the seat so your armpits rest on top of the pad.',
      'Keep the upper arms flat on the pad and curl up fully.',
      'Lower slowly until the arms are almost straight.',
    ],
    avoid: 'Lifting the elbows off the pad or dropping fast at the bottom.',
  },
  'cable-reverse-curl': {
    name: 'Cable Reverse Curl',
    demo: 'Reverse_Cable_Curl',
    type: 'weight',
    tips: [
      'Hold the bar with palms facing down, hands shoulder-width apart.',
      'Keep the elbows at your sides and wrists straight as you curl up.',
      'Lower slowly — you should feel it in the forearms.',
    ],
    avoid: 'Bending the wrists back or using too heavy a weight.',
  },
  'db-double-arm-extension': {
    name: 'D/B Double Arm Extension',
    demo: 'Standing_Dumbbell_Triceps_Extension',
    type: 'weight',
    tips: [
      'Hold one dumbbell with both hands overhead, arms straight.',
      'Lower it behind your head, keeping the elbows close and pointing up.',
      'Extend back to the top and squeeze the triceps.',
    ],
    avoid: 'Flaring the elbows out wide or arching the lower back.',
  },
  'skull-crusher': {
    name: 'Skull Crushers',
    demo: 'EZ-Bar_Skullcrusher',
    type: 'weight',
    tips: [
      'Lie on a bench with the bar held over your chest, arms straight.',
      'Bend only at the elbows and lower the bar toward your forehead.',
      'Keep the upper arms still and extend back up.',
    ],
    avoid: 'Moving the upper arms so it becomes a press. Start light.',
  },

  // ---------- Core ----------
  'warm-up': {
    name: 'Warm Up',
    demo: 'Walking_Treadmill',
    type: 'time',
    unit: 'min',
    tips: [
      'Do 5–10 minutes of light cardio such as brisk walking or cycling.',
      'Add arm circles, hip circles and leg swings.',
      'You should feel warm and slightly out of breath, not tired.',
    ],
    avoid: 'Skipping the warm-up and going straight to hard sets.',
  },
  plank: {
    name: 'Plank',
    demo: 'Plank',
    type: 'time',
    unit: 'sec',
    tips: [
      'Place elbows under shoulders and form a straight line from head to heels.',
      'Tighten your abs and glutes and breathe steadily.',
      'Look at the floor to keep your neck neutral.',
    ],
    avoid: 'Letting the hips sag or pushing them up high.',
  },
  'leg-raise': {
    name: 'Leg Raise',
    demo: 'Flat_Bench_Lying_Leg_Raise',
    type: 'reps',
    tips: [
      'Lie flat with hands under your hips and legs straight.',
      'Raise the legs to 90° while pressing your lower back into the floor.',
      'Lower slowly and stop just above the floor.',
    ],
    avoid: 'Arching the lower back off the floor or swinging the legs.',
  },
  'russian-twist': {
    name: 'Russian Twist',
    demo: 'Russian_Twist',
    type: 'reps',
    tips: [
      'Sit with knees bent, lean back slightly and keep your chest up.',
      'Rotate your shoulders and torso side to side, not just your arms.',
      'Move slowly; lift the feet only when you can keep your balance.',
    ],
    avoid: 'Rounding the back and twisting too fast.',
  },
  'mountain-climber': {
    name: 'Mountain Climber',
    demo: 'Mountain_Climbers',
    type: 'reps',
    tips: [
      'Start in a high plank with hands under your shoulders.',
      'Drive the knees toward your chest one at a time at a quick pace.',
      'Keep your hips level and your core tight.',
    ],
    avoid: 'Bouncing the hips up and down.',
  },
  'side-plank': {
    name: 'Side Plank',
    demo: 'Side_Bridge',
    type: 'time',
    unit: 'sec',
    tips: [
      'Lie on your side with the elbow directly under your shoulder.',
      'Lift your hips so your body forms a straight line.',
      'Hold, then repeat on the other side.',
    ],
    avoid: 'Letting the hips drop or the body rotate forward.',
  },
}
