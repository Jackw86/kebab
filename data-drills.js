'use strict';

// ============================================================
//  PitchIQ — data-drills.js
//  30 training drills covering all positions and categories
//  Date-seeded so the drill changes every day
// ============================================================

var ALL_DRILLS = [

  // ── BALL CONTROL ─────────────────────────────────────────

  { id:'bc1', title:'Toe Taps', emoji:'⚽',
    category:'Ball Control', difficulty:'beginner', duration:'5 mins',
    positions:['All'], equipment:['1 ball'], xpReward:10,
    tagline:'The most important warm-up drill in football.',
    description:'Stand over the ball and alternate tapping the top with your left and right foot as fast as possible. Keep knees slightly bent and stay on your toes throughout.',
    steps:[
      'Place the ball on the ground in front of you',
      'Lightly tap the top of the ball with right foot, then left foot',
      'Start slow — get the rhythm right first',
      'Build speed gradually — aim for 60 taps in 30 seconds',
      'Keep your head up as much as possible'
    ],
    coachTip:'Don\'t stamp on the ball — light touches only. Imagine the ball is an egg.',
    proInsight:'Every professional player uses toe taps as part of their warm-up. It activates the fast-twitch muscle fibres in your feet before more intense activity.'
  },

  { id:'bc2', title:'Inside-Outside Dribble', emoji:'🔄',
    category:'Ball Control', difficulty:'beginner', duration:'8 mins',
    positions:['All'], equipment:['1 ball','4 cones'], xpReward:15,
    tagline:'Master close control with both sides of your foot.',
    description:'Set up 4 cones in a straight line, 1 metre apart. Dribble through using only the inside and outside of one foot — no laces. Then repeat with the other foot.',
    steps:[
      'Place 4 cones in a line, 1 metre apart',
      'Start at one end with the ball at your feet',
      'Use inside of foot to push ball right of first cone',
      'Use outside of foot to pull it back left of second cone',
      'Continue through all cones, then turn and come back',
      'Do 3 sets with right foot, 3 sets with left foot'
    ],
    coachTip:'Keep the ball within one stride at all times — if it gets away, slow down.',
    proInsight:'Ronaldinho could dribble through a cone slalom at near-sprint pace because his inside-outside touch had been repeated tens of thousands of times from childhood.'
  },

  { id:'bc3', title:'Wall Passing', emoji:'🧱',
    category:'Ball Control', difficulty:'beginner', duration:'10 mins',
    positions:['All'], equipment:['1 ball','a wall'], xpReward:15,
    tagline:'The best solo passing drill there is.',
    description:'Stand 3 metres from a wall. Pass against the wall using the inside of your foot and control the return with a cushioned first touch. Vary distance and pace.',
    steps:[
      'Stand 3 metres from the wall',
      'Pass firmly with the inside of your right foot',
      'As it returns, cushion it with the inside of your left foot',
      'Pass back immediately — keep it going without stopping',
      'After 2 mins, increase distance to 5 metres',
      'After another 2 mins, try one-touch passing'
    ],
    coachTip:'Focus on your first touch — it should stop the ball dead, not bounce away.',
    proInsight:'Xavi Hernández practised wall passing for 30 minutes every single day growing up. He said it built his touch and rhythm more than any other drill.'
  },

  { id:'bc4', title:'Juggling Challenge', emoji:'🎪',
    category:'Ball Control', difficulty:'intermediate', duration:'10 mins',
    positions:['All'], equipment:['1 ball'], xpReward:20,
    tagline:'Builds feel for the ball like nothing else.',
    description:'Keep the ball off the ground using your feet, thighs and head. Start with a target of 10 consecutive touches and build from there. Record your best score.',
    steps:[
      'Drop the ball from your hands and let it bounce once, then kick it up',
      'Keep it in the air — use feet, knees or thighs',
      'Count each touch — that\'s your score',
      'If it hits the ground, start again',
      'Target: 10 → 20 → 50 → 100',
      'Try alternating feet only for extra challenge'
    ],
    coachTip:'Hit the bottom half of the ball to send it straight up — hitting the middle sends it sideways.',
    proInsight:'Ronaldinho could juggle for hours. He called it "playing with the ball" — building a relationship with it so close control became instinctive.'
  },

  { id:'bc5', title:'First Touch Under Pressure', emoji:'🎯',
    category:'Ball Control', difficulty:'advanced', duration:'10 mins',
    positions:['All'], equipment:['1 ball','2 cones','a partner'], xpReward:25,
    tagline:'Simulate match pressure on every touch.',
    description:'Set up two cones 2 metres apart as a target. Partner throws or passes from 8 metres. You must control it in one touch so it ends up between the cones.',
    steps:[
      'Set up 2 cones 2 metres apart, 2 metres in front of you',
      'Partner stands 8 metres away with the ball',
      'They throw or pass — you control with ONE touch into the cone target',
      'Vary: bouncing ball, aerial ball, fast pass, slow pass',
      'Count how many out of 10 land between the cones',
      'Switch roles after 10 attempts'
    ],
    coachTip:'Your first touch IS your second touch — use it to set yourself up for the next action.',
    proInsight:'Iniesta\'s first touch under pressure was his most elite quality — he received in positions that looked impossible and always emerged with the ball under control.'
  },

  // ── PASSING ─────────────────────────────────────────────

  { id:'pa1', title:'Triangle Passing', emoji:'🔺',
    category:'Passing', difficulty:'beginner', duration:'10 mins',
    positions:['All'], equipment:['1 ball','3 cones','3 players'], xpReward:15,
    tagline:'The foundation of all team passing play.',
    description:'Set up 3 cones in a triangle, 5 metres apart. Pass to the right, follow your pass and rotate. Then pass to the left. Keep it crisp and one-touch.',
    steps:[
      'Set up a triangle with cones 5 metres apart',
      'One player at each cone',
      'Player A passes to Player B, then follows the pass to take B\'s position',
      'B passes to C and follows, C passes to A and follows',
      '2 minutes clockwise, 2 minutes anticlockwise',
      'Progress to one-touch only'
    ],
    coachTip:'Pass and MOVE immediately — standing still after a pass kills the drill.',
    proInsight:'Barcelona used triangle passing as the foundation of all their training. Guardiola starts every session with triangles to get brain and feet working together.'
  },

  { id:'pa2', title:'Long Passing Accuracy', emoji:'📏',
    category:'Passing', difficulty:'intermediate', duration:'10 mins',
    positions:['Midfielder','Defender','All-Rounder'], equipment:['1 ball','4 cones'], xpReward:20,
    tagline:'Develop the range to switch play effectively.',
    description:'Set up two target zones (2 cones each) 20 metres apart and 3 metres wide. Strike long passes from one zone to land in the other. Target: 7/10.',
    steps:[
      'Mark two target zones with 2 cones each, 20 metres apart',
      'Stand behind one zone with the ball',
      'Strike a driven pass aimed at the opposite target zone',
      'Score 1 point if the ball lands within the cones',
      'Aim for 7 out of 10 accurate passes',
      'Vary: left foot, right foot, driven, lofted'
    ],
    coachTip:'Plant foot points at the target — if you miss left or right, check your plant foot direction.',
    proInsight:'David Beckham\'s crossing and long passing accuracy came from obsessive practice. He would stay after training every day hitting specific targets until the technique was automatic.'
  },

  { id:'pa3', title:'One-Two Combination', emoji:'↔️',
    category:'Passing', difficulty:'intermediate', duration:'8 mins',
    positions:['All'], equipment:['1 ball','2 cones','2 players'], xpReward:20,
    tagline:'The most effective pass in football — give and go.',
    description:'Player A passes to Player B (the wall) and immediately runs beyond a cone 5 metres ahead. B plays the return first-time into the space. A receives on the run.',
    steps:[
      'Place a cone 5 metres ahead of Player A',
      'A passes to B who stands 4 metres away at an angle',
      'As soon as A passes, they sprint beyond the cone',
      'B plays the ball first-time into the space beyond the cone',
      'A receives on the run, controls, and they reset',
      'Swap roles every 5 repetitions'
    ],
    coachTip:'Don\'t wait to see if the pass is good before running — pass and go simultaneously.',
    proInsight:'Thierry Henry and Patrick Vieira practised one-twos so obsessively that Henry described it as "automatic — I didn\'t think, I just moved".'
  },

  { id:'pa4', title:'Rondo (5v2)', emoji:'🔵',
    category:'Passing', difficulty:'intermediate', duration:'15 mins',
    positions:['All'], equipment:['1 ball','bibs','7 players'], xpReward:25,
    tagline:'The drill used by every top team in the world.',
    description:'Five players form a circle roughly 8 metres wide. Two in the middle try to win the ball. If the middle wins it, the player who lost it goes in.',
    steps:[
      'Form a circle with 5 players — roughly 8 metres diameter',
      'Two players start in the middle',
      'Outer players pass to each other, avoiding the two inside',
      'Maximum 2 touches (1 touch for advanced players)',
      'If a middle player wins it — the player who lost it goes in',
      'Play for 10 minutes straight'
    ],
    coachTip:'The spare player (not being pressed) must constantly offer an angle — never stand still.',
    proInsight:'Barcelona used rondos before every single training session for 20+ years. Xavi said it was more important than any tactical work — it built tempo, passing quality and game intelligence simultaneously.'
  },

  // ── SHOOTING ────────────────────────────────────────────

  { id:'sh1', title:'Shooting on the Turn', emoji:'🔄',
    category:'Shooting', difficulty:'intermediate', duration:'10 mins',
    positions:['Striker','Midfielder','All-Rounder'], equipment:['6 balls','2 cones','a goal'], xpReward:20,
    tagline:'Score before defenders can react.',
    description:'Stand with your back to goal 12 metres out. Partner plays a ball to your feet. Receive, turn in one movement and shoot. No extra touches.',
    steps:[
      'Stand 12 metres from goal, back to goal',
      'Partner stands 8 metres behind you with the ball',
      'They pass to your feet',
      'Open your body as the ball arrives and take it on the half-turn',
      'Shoot first or second touch — no more',
      'Vary: turn left and shoot, turn right and shoot, fake the turn'
    ],
    coachTip:'The turn and the shot should feel like one movement — receive, turn, shoot.',
    proInsight:'Thierry Henry practised this drill obsessively at Arsenal. His ability to receive and shoot in one fluid motion came from thousands of hours of exactly this exercise.'
  },

  { id:'sh2', title:'Finishing from Crosses', emoji:'🏹',
    category:'Shooting', difficulty:'intermediate', duration:'12 mins',
    positions:['Striker','All-Rounder'], equipment:['6 balls','a goal','2 players'], xpReward:20,
    tagline:'Score from the most common chance in football.',
    description:'Crosser stands on the wing with 6 balls. Striker starts at the penalty spot and makes a run to meet the cross. Crosser delivers — striker finishes first time.',
    steps:[
      'Crosser stands wide right or wide left with 6 balls',
      'Striker starts at the penalty spot',
      'Striker makes a run — near post, far post, or penalty spot',
      'Crosser delivers when the striker starts their run',
      'Striker finishes first time if possible',
      '6 crosses from each side — count goals'
    ],
    coachTip:'Attack the ball — don\'t wait for it to come to you. Arrive at the ball, don\'t let the ball arrive at you.',
    proInsight:'Alan Shearer scored the majority of his goals from crosses. He stayed late every day practising crossing runs — the timing became so automatic he could do it in his sleep.'
  },

  { id:'sh3', title:'Penalty Pressure', emoji:'🥅',
    category:'Shooting', difficulty:'intermediate', duration:'10 mins',
    positions:['All'], equipment:['5 balls','a goal','a goalkeeper (optional)'], xpReward:20,
    tagline:'Practise the most pressured moment in football.',
    description:'Take 5 penalties. Before each one, do 10 burpees first to simulate fatigue and pressure. Pick your spot before you start your run-up. Don\'t change your mind.',
    steps:[
      'Place the ball on the penalty spot',
      'Do 10 burpees immediately before each kick',
      'DECIDE which corner before you start your run-up',
      'Commit to the decision — do NOT change it mid-run',
      'Strike with the inside of the foot for placement or laces for power',
      'Take 5 penalties — count how many you score'
    ],
    coachTip:'Decide your spot, look at it once, then look at the ball. Changing your mind mid-run is the biggest cause of missed penalties.',
    proInsight:'Gareth Southgate missed a crucial Euro 96 penalty. He later revealed he had changed his mind during the run-up. Every penalty coach now emphasises: decide and commit before you move.'
  },

  { id:'sh4', title:'Volley Technique', emoji:'💥',
    category:'Shooting', difficulty:'advanced', duration:'10 mins',
    positions:['Striker','Midfielder','All-Rounder'], equipment:['6 balls','a goal','a server'], xpReward:25,
    tagline:'One of football\'s hardest and most spectacular techniques.',
    description:'Server tosses the ball underarm from 6 metres. Strike it on the volley before it bounces, aiming low at the corners. Keep your toe down and ankle locked.',
    steps:[
      'Server stands 6 metres away to the side',
      'They toss the ball underarm at medium height',
      'Strike the ball before it bounces — keep your ankle locked',
      'Toe pointing down, lean slightly over the ball',
      'Aim for low corners — high volleys are easy to save',
      '10 attempts each side, count goals'
    ],
    coachTip:'Toe down, ankle locked, head over the ball — the three keys to a clean volley.',
    proInsight:'Zinedine Zidane\'s 2002 Champions League final volley is considered the greatest goal ever scored. It was built on thousands of hours of exactly this practice.'
  },

  // ── DEFENDING ───────────────────────────────────────────

  { id:'de1', title:'Jockeying Drill', emoji:'🛡️',
    category:'Defending', difficulty:'beginner', duration:'8 mins',
    positions:['Defender','Midfielder','All-Rounder'], equipment:['1 ball','4 cones','2 players'], xpReward:15,
    tagline:'The most important defensive skill — patience.',
    description:'Mark a 10x5 metre channel with cones. Attacker tries to dribble from one end to the other. Defender must jockey — staying low, side-on, balanced — without diving in.',
    steps:[
      'Mark a 10x5 metre channel',
      'Attacker starts at one end, defender faces them',
      'Attacker dribbles toward the defender',
      'Defender jockeys — side-on, low, on toes, channelling toward the side',
      'NO TACKLING for the first minute — just jockey',
      'After 1 minute, defender can tackle when certain'
    ],
    coachTip:'Stay 1-2 metres away — too close and they beat you with a feint, too far and they run past.',
    proInsight:'Claude Makélélé was the master jockey — he rarely dove in, preferring to guide attackers away from dangerous areas until he sensed the perfect moment to steal the ball.'
  },

  { id:'de2', title:'Recovery Run', emoji:'🏃',
    category:'Defending', difficulty:'intermediate', duration:'8 mins',
    positions:['Defender','Midfielder','All-Rounder'], equipment:['1 ball','4 cones','2 players'], xpReward:20,
    tagline:'Getting beaten is fine — not recovering is not.',
    description:'Defender starts 3 metres behind the attacker. Attacker has a head start toward goal. Defender must sprint to catch up and get goalside before the attacker shoots.',
    steps:[
      'Set up a goal at one end',
      'Attacker stands 15 metres from goal',
      'Defender starts 3 metres BEHIND the attacker',
      'On signal, attacker runs toward goal, defender sprints to recover',
      'Defender\'s goal: get goalside before the shot',
      'Attacker\'s goal: shoot before the defender recovers',
      '5 attempts each — swap roles'
    ],
    coachTip:'Sprint on the inside of the attacker\'s path — the shortest route to goalside.',
    proInsight:'N\'Golo Kanté made his career on recovery runs. His ability to track back from advanced positions was unprecedented — built on relentless practice.'
  },

  { id:'de3', title:'Heading Duel', emoji:'🏹',
    category:'Defending', difficulty:'intermediate', duration:'10 mins',
    positions:['Defender','All-Rounder'], equipment:['1 ball','2 players'], xpReward:20,
    tagline:'Win the air and you control the game.',
    description:'Two players stand facing each other. Server tosses the ball between them. Both compete to win the header. Focus on timing your jump and attacking the ball.',
    steps:[
      'Two players stand 1 metre apart facing each other',
      'Server stands 3 metres away',
      'Server tosses the ball between the two players',
      'Both jump to head it — timing and jump are everything',
      'Winner scores a point — first to 5 wins',
      'Progress: server varies height, distance and timing'
    ],
    coachTip:'Jump OFF one foot for more height and control — two-footed jumps are slower.',
    proInsight:'John Terry and Rio Ferdinand dominated aerial duels for a decade at international level. Both credited their heading ability to thousands of hours of competitive heading drills exactly like this one.'
  },

  { id:'de4', title:'Tackle Timing', emoji:'⚡',
    category:'Defending', difficulty:'advanced', duration:'10 mins',
    positions:['Defender','Midfielder','All-Rounder'], equipment:['1 ball','2 cones','2 players'], xpReward:25,
    tagline:'Know WHEN to tackle — the defender\'s most important decision.',
    description:'Attacker dribbles at speed toward two cones as a goal (2m wide). Defender must decide: jockey and force wide, or commit to a tackle. Score points for each outcome.',
    steps:[
      'Set up two cones 2 metres apart as a goal',
      'Attacker starts 8 metres from the goal',
      'Defender starts between attacker and goal',
      'Attacker dribbles at speed toward the goal',
      'Defender: JOCKEY until the right moment, then tackle',
      '5 attempts each — swap roles'
    ],
    coachTip:'Tackle when the ball is slightly away from their foot — that\'s your window. Never tackle when the ball is under their control.',
    proInsight:'Sergio Ramos was famous for timing tackles at the exact moment. He rarely dove in early — he waited, waited, then struck when the ball was furthest from the attacker\'s foot.'
  },

  // ── GOALKEEPER ──────────────────────────────────────────

  { id:'gk1', title:'Footwork Ladder', emoji:'🧤',
    category:'Goalkeeper', difficulty:'beginner', duration:'8 mins',
    positions:['Goalkeeper'], equipment:['An agility ladder or cones'], xpReward:15,
    tagline:'Goalkeeper footwork is the foundation of everything.',
    description:'Use an agility ladder or 8 cones spaced 50cm apart. Perform quick feet patterns — two feet in each box, side shuffle, in-out. Then explode to either side when the coach points.',
    steps:[
      'Set up the ladder or 8 cones 50cm apart',
      'High knees: two feet in each box, arms pumping',
      'Lateral shuffle: step in with right then left, step out with left then right',
      'In-out: both feet in, then straddle outside, keep moving forward',
      'After each run, freeze in ready position',
      'Coach points left or right — explode to dive that way'
    ],
    coachTip:'Stay on your toes throughout — heels touching the ground slows your movement.',
    proInsight:'Alisson Becker credits goalkeeper-specific footwork drills as the foundation of his shot-stopping ability. Great positioning reduces how often you need to make extraordinary saves.'
  },

  { id:'gk2', title:'Shot Stopping Basics', emoji:'🥅',
    category:'Goalkeeper', difficulty:'intermediate', duration:'12 mins',
    positions:['Goalkeeper'], equipment:['6 balls','a goal','a shooter'], xpReward:20,
    tagline:'The most fundamental skill for any goalkeeper.',
    description:'Shooter stands 12 metres from goal. Takes 6 shots — 2 low to each corner, 2 high to each corner. Goalkeeper works on technique: footwork to set, then dive or step to save.',
    steps:[
      'Goalkeeper starts in ready position — on toes, hands up',
      'Shooter takes aim from 12 metres',
      'Low shot left corner: step across, get behind the ball, cushion save',
      'Low shot right corner: same, opposite side',
      'High shot: step across, jump, catch or parry over the bar',
      'Vary the order so the keeper doesn\'t know where it\'s going'
    ],
    coachTip:'Move your feet FIRST — get your body behind the ball, then your hands.',
    proInsight:'Manuel Neuer practises every type of save at full intensity every single day. His footwork is so precise he rarely needs to dive — he\'s already in position.'
  },

  { id:'gk3', title:'Cross Claiming', emoji:'✋',
    category:'Goalkeeper', difficulty:'advanced', duration:'12 mins',
    positions:['Goalkeeper'], equipment:['6 balls','a goal','crosser','1-2 challengers'], xpReward:25,
    tagline:'Own your box — don\'t let attackers dominate it.',
    description:'Crosser delivers 6 balls from wide positions. Goalkeeper must decide: come and claim, or organise defenders. When coming, call "KEEPER!" loudly and take at the highest point.',
    steps:[
      'Crosser stands 15 metres wide with 6 balls',
      'One or two players in the box as challengers',
      'Crosser delivers when keeper signals ready',
      'Keeper: decide instantly — come or stay',
      'If coming: call "KEEPER!" loudly, jump off one foot, catch at highest point',
      'If staying: shout "AWAY!" and direct the defender'
    ],
    coachTip:'Commit fully — half-hearted claims lead to collisions and dropped balls.',
    proInsight:'Ederson at Man City commands his area so aggressively that City\'s defenders trust him completely. That trust is built in training through exactly this kind of decisive claiming practice.'
  },

  // ── FITNESS & AGILITY ───────────────────────────────────

  { id:'fi1', title:'Sprint and Touch', emoji:'⚡',
    category:'Fitness', difficulty:'intermediate', duration:'8 mins',
    positions:['All'], equipment:['4 cones'], xpReward:15,
    tagline:'Football-specific speed — short, sharp, explosive.',
    description:'Set up 4 cones in a 10x10 metre square. Sprint to each cone in order, touch it with your hand, then sprint back to the start. Rest 30 seconds. Do 6 sets.',
    steps:[
      'Set up 4 cones at corners of a 10x10 metre square',
      'Start at cone 1',
      'Sprint to cone 2, touch it with your hand',
      'Sprint back to cone 1',
      'Sprint to cone 3 (diagonal), touch, sprint back',
      'Sprint to cone 4, touch, sprint back — rest 30 seconds — repeat 6 times'
    ],
    coachTip:'Drive your arms — arm speed creates leg speed. Sprint low on the way, stay low through the turn.',
    proInsight:'Football-specific speed is developed in 10-30 metre bursts — not long-distance running. This drill exactly replicates the sprint demands of a professional match.'
  },

  { id:'fi2', title:'Box to Box Runs', emoji:'🏃',
    category:'Fitness', difficulty:'advanced', duration:'12 mins',
    positions:['Midfielder','All-Rounder'], equipment:['4 cones'], xpReward:20,
    tagline:'Build the engine that runs the game.',
    description:'Sprint from one penalty area to the other (approx. 68 metres). Walk back. Repeat 8 times. Time your sprints and try to keep within 2 seconds of your best time.',
    steps:[
      'Mark the two penalty areas with cones',
      'Start at one penalty area',
      'Sprint flat out to the other penalty area — time it',
      'Walk back (this is your rest)',
      'Repeat 8 times — stay within 2 seconds of your first sprint'
    ],
    coachTip:'The test isn\'t how fast you go — it\'s consistency. If times drop massively, you\'re going too fast early.',
    proInsight:'Steven Gerrard was famous for box-to-box runs at Liverpool. His fitness coach tracked his sprint times across 90 minutes — the consistency of times indicated peak match fitness.'
  },

  { id:'fi3', title:'Reaction Ball Drill', emoji:'👁️',
    category:'Fitness', difficulty:'intermediate', duration:'8 mins',
    positions:['All'], equipment:['1 ball','2 cones'], xpReward:15,
    tagline:'Train your reactions — football is about split-second decisions.',
    description:'Two players stand 5 metres apart. One holds the ball and without warning drops it. The other must react immediately and sprint to reach the ball before it bounces twice.',
    steps:[
      'Two players stand 5 metres apart',
      'Player A holds the ball at chest height',
      'Player B stands ready in athletic position',
      'Without warning, Player A drops the ball',
      'Player B must reach the ball before it bounces twice',
      '10 reactions each — count successes'
    ],
    coachTip:'Stay in athletic position — weight forward, on toes, knees bent. A flat-footed reaction is half a second slower.',
    proInsight:'Goalkeepers and strikers both use reaction drills. Kylian Mbappé specifically trains reaction time because his first step explosiveness is what makes him so devastating.'
  },

  // ── TACTICS ─────────────────────────────────────────────

  { id:'ta1', title:'Shadow Play (Without Ball)', emoji:'📐',
    category:'Tactics', difficulty:'intermediate', duration:'10 mins',
    positions:['All'], equipment:['Cones to mark zones','A coach or leader'], xpReward:20,
    tagline:'Learn your shape before the ball is involved.',
    description:'The team walks through their formation and movement patterns without a ball. Coach calls out scenarios and players move to their correct positions.',
    steps:[
      'Mark out a half-pitch with cones showing zones',
      'Players take their starting positions in formation',
      'Coach calls "ball at right back" — everyone shifts shape accordingly',
      'Coach calls "press trigger" — everyone moves to press positions',
      'Coach calls "ball lost centrally" — everyone drops into defensive shape',
      'Walk through it 3 times, then jog through it 3 times'
    ],
    coachTip:'Shadow play looks boring but it\'s how the best teams in the world install their patterns. When the ball comes, the shape is automatic.',
    proInsight:'Pep Guardiola is famous for extensive shadow play sessions — sometimes for 45 minutes before a ball is introduced. He says patterns must be automatic before adding the complexity of the ball.'
  },

  { id:'ta2', title:'Possession Square', emoji:'🔷',
    category:'Tactics', difficulty:'intermediate', duration:'15 mins',
    positions:['All'], equipment:['1 ball','cones for a 15x15m square','6+ players'], xpReward:20,
    tagline:'Keeping the ball under tactical pressure.',
    description:'4 players keep possession against 2 defenders inside a 15x15 metre square. Score a point for every 5 consecutive passes.',
    steps:[
      'Mark a 15x15 metre square with cones',
      '4 players spread around inside, 2 defenders inside',
      'Possession team tries to keep the ball',
      'Score 1 point for every 5 consecutive passes without losing',
      'When defenders win it, the player who lost it becomes a defender',
      'Play for 10 minutes — track the score'
    ],
    coachTip:'The player WITHOUT the ball is the most important — constantly move to offer an angle.',
    proInsight:'Luis Enrique used possession squares as the core of Barcelona\'s daily training. Small-sided possession builds the decision-making speed that shows in 11v11 matches.'
  },

  { id:'ta3', title:'Pressing Pattern Drill', emoji:'⚡',
    category:'Tactics', difficulty:'advanced', duration:'12 mins',
    positions:['All'], equipment:['1 ball','cones','6+ players','bibs'], xpReward:25,
    tagline:'Press as a unit — not as individuals.',
    description:'Set up a 30x20 zone. Blue team plays out from the back. Red team presses in a coordinated shape — when the trigger occurs, all three forwards press simultaneously.',
    steps:[
      'Mark a 30x20 zone — one team defends, one presses',
      'Defending team starts with the ball at the back',
      'Pressing team waits for the trigger (coach signals or back pass occurs)',
      'On trigger: all three forwards press simultaneously in their correct angles',
      'Goal: force the long ball or win possession within 6 seconds',
      'Reset if not won in 6 seconds — analyse what went wrong'
    ],
    coachTip:'Press at an ANGLE — not straight at the player. An angled press cuts off the back pass and forces the ball one direction.',
    proInsight:'Liverpool\'s famous pressing under Klopp works because every player knows exactly when and where to press. The coordination is drilled thousands of times before it works in matches.'
  },

  // ── AWARENESS ───────────────────────────────────────────

  { id:'aw1', title:'Head Up Dribbling', emoji:'👁️',
    category:'Awareness', difficulty:'intermediate', duration:'10 mins',
    positions:['All'], equipment:['1 ball','4 cones','a partner'], xpReward:15,
    tagline:'Dribble AND see what\'s around you.',
    description:'Dribble around a 10x10 metre square. Partner holds up a number of fingers. You must call out the number while dribbling — without looking down at the ball.',
    steps:[
      'Mark a 10x10 metre square with cones',
      'Start dribbling around the outside of the square',
      'Partner stands outside with hand raised showing fingers',
      'Call out the number WITHOUT looking down',
      'Partner changes the number randomly every 5-10 seconds',
      '3 minutes clockwise, 3 minutes anticlockwise'
    ],
    coachTip:'Use your peripheral vision — feel the ball with your feet while seeing your partner.',
    proInsight:'Iniesta was famous for always playing with his head up. He said he "felt" the ball rather than watched it — a skill built through thousands of touch drills done with eyes forward.'
  },

  { id:'aw2', title:'Scanning Before Receiving', emoji:'🔍',
    category:'Awareness', difficulty:'advanced', duration:'10 mins',
    positions:['Midfielder','All-Rounder'], equipment:['1 ball','4 cones','3+ players'], xpReward:25,
    tagline:'The elite habit that separates good players from great ones.',
    description:'Before every pass is played to you, you must look over both shoulders. A monitor watches — you lose a point every time you receive without scanning first.',
    steps:[
      'Set up a passing triangle or square with 3-4 players',
      'A "monitor" watches — they call "SCAN!" if you don\'t look before receiving',
      'Before every pass TO you, turn and scan both shoulders',
      'Score: minus 1 point for every missed scan',
      'Play for 5 minutes — aim for zero minus points'
    ],
    coachTip:'Scan BEFORE the ball is played — once it\'s coming it\'s too late.',
    proInsight:'Research at Liverpool FC showed scanning frequency was the single biggest predictor of passing quality in elite midfielders. Jordan Henderson scans approximately 40 times per minute on the ball.'
  },

  // ── POSITION-SPECIFIC ───────────────────────────────────

  { id:'st1', title:'Striker Diagonal Runs', emoji:'⚡',
    category:'Movement', difficulty:'intermediate', duration:'10 mins',
    positions:['Striker','All-Rounder'], equipment:['4 balls','cones','a goal','2 players'], xpReward:20,
    tagline:'The run that stretches every defence.',
    description:'Start central, make a diagonal run toward the corner of the penalty area. Midfielder plays the ball into the channel. Striker receives on the run and finishes.',
    steps:[
      'Striker starts at the penalty spot, facing the midfielder',
      'Midfielder stands 20 metres away with the ball',
      'Striker drops deep, then suddenly makes a diagonal run left',
      'Midfielder plays the ball into the channel ahead of the run',
      'Striker receives, takes 1 touch, and finishes',
      'Repeat to the right — 5 runs each side'
    ],
    coachTip:'The fake drop before the run creates separation — commit to the drop, then explode diagonally.',
    proInsight:'Thierry Henry\'s diagonal runs were so precise that Patrick Vieira said he always knew exactly where to play the ball before he even looked up.'
  },

  { id:'mi1', title:'Midfielder Receive and Drive', emoji:'🎯',
    category:'Movement', difficulty:'intermediate', duration:'10 mins',
    positions:['Midfielder','All-Rounder'], equipment:['4 balls','cones','2 players'], xpReward:20,
    tagline:'Receive deep, drive forward — the midfielder\'s heartbeat.',
    description:'Receive a back pass from a defender position, then drive forward 10 metres with the ball before playing a forward pass. Simulates the midfielder receiving and breaking lines.',
    steps:[
      'Defender stands 10 metres behind with ball',
      'Midfielder faces away and calls for the ball',
      'Receives and turns in one movement',
      'Drives forward 10 metres with the ball under close control',
      'Plays a forward pass to a target player or into a zone',
      'Jog back and repeat — 8 repetitions'
    ],
    coachTip:'The first touch should set you up to drive forward — not sideways, not back.',
    proInsight:'Kevin De Bruyne\'s ability to receive and immediately drive into space is one of the most dangerous actions in modern football — built from exactly this type of repetitive practice.'
  },

  { id:'de5', title:'Defender Step and Cover', emoji:'🛡️',
    category:'Defending', difficulty:'advanced', duration:'10 mins',
    positions:['Defender','All-Rounder'], equipment:['1 ball','cones','3 players'], xpReward:25,
    tagline:'The CB partnership in action — step and cover.',
    description:'Two centre-backs work together. CB1 steps aggressively to press. CB2 drops and covers the space behind. Practice until the communication and movement is instinctive.',
    steps:[
      'Set up two centre-backs side by side',
      'Attacker starts 15 metres ahead with the ball',
      'CB1 steps forward aggressively to press',
      'CB2 immediately drops and shifts to cover the space CB1 has left',
      'Attacker tries to play a through ball — CB2 must be there',
      'Swap CB1 and CB2 roles after 5 repetitions'
    ],
    coachTip:'CB2 must communicate immediately when CB1 steps — "I\'ve got the cover, GO!" — the verbal trigger is the key.',
    proInsight:'Rio Ferdinand and John Terry\'s partnership was so intuitive they rarely needed to communicate verbally — but they got there through thousands of hours of exactly this type of coordinated defensive work.'
  },

  // ── MENTAL ──────────────────────────────────────────────

  { id:'me1', title:'Visualisation Session', emoji:'🧠',
    category:'Mental', difficulty:'beginner', duration:'8 mins',
    positions:['All'], equipment:['None'], xpReward:15,
    tagline:'The training session that happens in your head.',
    description:'Sit or lie in a quiet place. Close your eyes and vividly imagine yourself performing specific football actions successfully. See every detail — the pitch, the crowd, the ball.',
    steps:[
      'Find a quiet place and sit or lie comfortably',
      'Close your eyes and take 10 deep breaths to relax',
      'Imagine yourself in your specific position on the pitch',
      'Visualise making a specific action — a pass, a tackle, a save — perfectly',
      'Use all your senses: feel the ball, hear the crowd, see the space',
      'Run through 5 specific scenarios — each one ending in success'
    ],
    coachTip:'The more vivid and specific the imagery, the more effective it is. See colours, hear sounds, feel the ball.',
    proInsight:'Cristiano Ronaldo is documented doing a 15-minute visualisation routine the night before every major match. He visualises specific scenarios — including scoring — in complete detail.'
  },

  { id:'me2', title:'Pressure Situation Mindset', emoji:'💎',
    category:'Mental', difficulty:'advanced', duration:'8 mins',
    positions:['All'], equipment:['None'], xpReward:20,
    tagline:'What separates good players from great ones is what happens under pressure.',
    description:'Write down 3 moments where you felt maximum pressure. What happened to your body? What did you do? Then rewrite the outcome — what does the best version of you do?',
    steps:[
      'Write down 3 moments in football where you felt maximum pressure',
      'Describe what happened to your body (heart rate, breathing, tension)',
      'Describe what you did and what happened',
      'For each moment, rewrite the outcome — how should you have responded?',
      'Create a "reset cue" — a word, phrase, or action you use to refocus after a mistake',
      'Practise the reset cue 10 times deliberately. Breathe. Reset. Refocus.'
    ],
    coachTip:'Mistakes are data. They tell you where to improve. The best players treat every error as information, never as identity.',
    proInsight:'The Navy SEALs use "box breathing" in high-pressure situations — the same technique used by penalty takers at the top level. It physically slows the heart rate within 60 seconds.'
  },

];

// ── Get today\'s drill — cycles through all drills based on day of year
function getTodaysDrill() {
  var now = new Date();
  var start = new Date(now.getFullYear(), 0, 0);
  var dayOfYear = Math.floor((now - start) / 86400000);
  return ALL_DRILLS[dayOfYear % ALL_DRILLS.length];
}

// Get drills filtered by position
function getDrillsForPosition(position) {
  if (!position || position === 'All-Rounder') return ALL_DRILLS;
  return ALL_DRILLS.filter(function(d) {
    return d.positions.indexOf('All') !== -1 || d.positions.indexOf(position) !== -1;
  });
}

// Get drills by category
function getDrillsByCategory(category) {
  return ALL_DRILLS.filter(function(d) { return d.category === category; });
}

var DRILL_CATEGORIES = (function() {
  var cats = {};
  ALL_DRILLS.forEach(function(d) { cats[d.category] = true; });
  return Object.keys(cats);
})();

console.log('PitchIQ data-drills.js loaded —', ALL_DRILLS.length, 'drills');
