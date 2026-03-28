'use strict';

// ============================================================
//  PitchIQ — data.js
//  Core data: 16 chapters · 480 questions
//  Chapters: f1-f5 (Fundamentals), t1-t3 (Tactics),
//            s1 (Striker), m1 (Midfielder), d1 (Defender),
//            g1 (Goalkeeper), r1-r2 (Rules), p1-p2 (Pro Knowledge)
// ============================================================

const LEVEL_XP = [0, 0, 150, 350, 600, 900, 1300, 1800, 2500, 3400, 4500];

var ALL_CHAPTERS = [

  // ── FUNDAMENTALS ──────────────────────────────────────────

  {
    id: 'f1', title: 'Ball Control Basics', emoji: '⚽',
    cat: 'Fundamentals', xp: 20, order: 1,
    desc: 'Master the foundations of receiving and controlling the ball.',
    questions: [
      { q: 'What is "first touch"?', difficulty: 1, a: 2,
        opts: ['How fast you run', 'A type of foul', 'How well you control the ball on arrival', 'A shooting technique'],
        exp: 'First touch sets up every action that follows — it is the single most important skill in football.' },
      { q: 'Which surface gives the softest first touch?', difficulty: 1, a: 0,
        opts: ['Inside of the foot', 'The toe', 'The heel', 'The kneecap'],
        exp: 'The inside of the foot gives the largest, most cushioned surface for a clean touch.' },
      { q: 'Why move toward the ball rather than wait?', difficulty: 1, a: 3,
        opts: ['To look more confident', 'It is required by the laws', 'To confuse the opponent', 'To control timing and get ahead of markers'],
        exp: 'Moving to meet the ball lets you dictate pace and timing rather than reacting.' },
      { q: 'What does "cushioning" the ball mean?', difficulty: 2, a: 1,
        opts: ['Wearing protective equipment', 'Relaxing the receiving surface to absorb pace', 'Heading the ball softly', 'Running slowly with the ball'],
        exp: 'Cushioning means withdrawing your foot slightly on contact to kill the ball\'s pace.' },
      { q: 'A chest trap is used when the ball arrives...?', difficulty: 2, a: 2,
        opts: ['Along the ground', 'At knee height', 'Above the waist through the air', 'From a throw-in only'],
        exp: 'The chest is the correct surface for aerial balls arriving above the waist.' },
      { q: 'What is a "directional first touch"?', difficulty: 3, a: 0,
        opts: ['A touch that sets the ball into space for your next action', 'Any touch where the ball moves at least a metre', 'A touch with your non-dominant foot', 'Only available to centre-forwards'],
        exp: 'Elite players use the first touch as a weapon — it eliminates a second touch and creates instant space.' },
      { q: 'Close control means keeping the ball...?', difficulty: 1, a: 3,
        opts: ['Far ahead', 'Behind your body', 'At arm\'s length', 'Very close to your feet'],
        exp: 'Close control means the ball never strays far enough for defenders to challenge for it.' },
    ]
  },

  {
    id: 'f2', title: 'Passing Principles', emoji: '🎯',
    cat: 'Fundamentals', xp: 20, order: 2,
    desc: 'Understand the art of moving the ball with precision and purpose.',
    questions: [
      { q: 'What does "weight of pass" mean?', difficulty: 1, a: 3,
        opts: ['How heavy the ball is', 'The direction', 'Whether you use dominant foot', 'The power and pace applied to the pass'],
        exp: 'Weight determines whether your teammate can control it comfortably.' },
      { q: 'Where do you aim when passing to a running teammate?', difficulty: 1, a: 0,
        opts: ['Into the space they are running into', 'At their current feet', 'At the defender', 'Straight ahead regardless'],
        exp: 'Pass to where they WILL BE — not where they are now.' },
      { q: 'What is a "through ball"?', difficulty: 2, a: 1,
        opts: ['A pass through an opponent\'s legs', 'A pass played into space behind the defensive line', 'A deliberate back-pass to the goalkeeper', 'A quickly taken throw-in'],
        exp: 'A through ball splits the defence by playing behind the defensive line.' },
      { q: 'What does one-touch passing require?', difficulty: 2, a: 3,
        opts: ['Strong legs', 'Lightweight boots', 'Running faster', 'Pre-scanning before the ball arrives'],
        exp: 'One-touch passing only works if the decision is already made before the ball arrives.' },
      { q: 'What is a "switch of play"?', difficulty: 2, a: 2,
        opts: ['Changing formation mid-game', 'A substitution technique', 'A long diagonal pass moving the ball quickly to the other flank', 'Swapping two outfield players\' positions'],
        exp: 'Switching play exploits opponents who have overloaded one side.' },
      { q: 'What is the "third man" concept?', difficulty: 4, a: 0,
        opts: ['Two passes that free a third player in space', 'Always positioning three outfield players ahead of the ball', 'Playing with three dedicated strikers', 'A set piece routine using three players'],
        exp: 'Player A passes to B, B plays to C — but A has already run to receive back from C, arriving unmarked.' },
      { q: 'The safest pass under pressure is usually...?', difficulty: 1, a: 1,
        opts: ['A long ball forward over the defence', 'The quickest pass to a free teammate in a safe position', 'A nutmeg to escape through the defender\'s legs', 'A long diagonal switch to the opposite full-back'],
        exp: 'Under pressure, retain possession first — quick to the free teammate.' },
    ]
  },

  {
    id: 'f3', title: 'Dribbling & Beating Players', emoji: '💨',
    cat: 'Fundamentals', xp: 25, order: 3,
    desc: 'Learn when and how to take on defenders effectively.',
    questions: [
      { q: 'When approaching a defender 1v1, run at...?', difficulty: 1, a: 2,
        opts: ['Full sprint — speed intimidates the defender', 'Walking pace — lull them into a false sense', 'Controlled pace allowing direction changes at any moment', 'Moving sideways to shield the ball'],
        exp: 'Controlled approach lets you change direction explosively — full sprint takes away your options.' },
      { q: 'What is a "feint"?', difficulty: 1, a: 0,
        opts: ['A fake movement to deceive the defender', 'A type of foul', 'A long pass', 'Diving'],
        exp: 'A feint shifts the defender\'s weight the wrong way — creating the space you need.' },
      { q: 'What is a "step-over"?', difficulty: 2, a: 3,
        opts: ['Stepping over the ball to fake', 'A tackle technique', 'A goalkeeper move', 'Circling your foot around the ball to fake direction'],
        exp: 'The step-over tricks the defender\'s weight — timing it just as they commit is the key.' },
      { q: 'Why is accelerating AFTER a beat important?', difficulty: 2, a: 1,
        opts: ['It looks more impressive', 'Creates distance before the defender can recover', 'Tires the defender out faster', 'The rules require it'],
        exp: 'Hesitate after beating a defender and they recover instantly — the burst away is what counts.' },
      { q: 'What does "shielding the ball" mean?', difficulty: 2, a: 2,
        opts: ['Hiding the ball behind both feet', 'Passing the ball quickly before a challenge', 'Using your body legally between the ball and defender', 'A goalkeeper technique only'],
        exp: 'Shielding uses your body as a legal barrier — arms out to feel the defender, ball on the far foot.' },
      { q: 'When dribbling, where should your eyes be?', difficulty: 3, a: 3,
        opts: ['Down at the ball for perfect control', 'At the defender\'s feet', 'At the coach on the touchline', 'Up — scanning with peripheral vision on the ball'],
        exp: 'Elite dribblers barely look at the ball — eyes read space ahead, feet feel the ball instinctively.' },
      { q: 'What is a "nutmeg"?', difficulty: 1, a: 1,
        opts: ['A type of foul', 'Passing the ball through an opponent\'s legs', 'A heading technique', 'A goalkeeper save'],
        exp: 'A nutmeg is both effective and psychologically deflating for the defender.' },
    ]
  },

  {
    id: 'f4', title: 'Shooting Technique', emoji: '💥',
    cat: 'Fundamentals', xp: 25, order: 4,
    desc: 'Develop clinical finishing technique from all positions.',
    questions: [
      { q: 'For a powerful shot, your standing foot should be...?', difficulty: 1, a: 1,
        opts: ['Well behind the ball', 'Level with the ball pointing at target', 'In front of the ball', 'As far away as possible'],
        exp: 'Plant foot position determines power and direction — level with the ball, pointed at target.' },
      { q: 'Which part of the foot for a driven shot?', difficulty: 1, a: 3,
        opts: ['The toe', 'The inside', 'The heel', 'The laces (instep)'],
        exp: 'The laces provide the largest, hardest contact surface for a clean powerful strike.' },
      { q: 'Where are goalkeepers hardest to beat?', difficulty: 2, a: 0,
        opts: ['Low to either corner', 'Straight at them', 'High corners', 'Above the crossbar'],
        exp: 'Low corners force the keeper to change height AND direction — most difficult to save.' },
      { q: 'What is "shooting on the half-turn"?', difficulty: 2, a: 2,
        opts: ['Spinning fully before shooting', 'A free kick technique', 'Receiving body half-open so you shoot immediately without turning', 'Shooting with your weaker foot'],
        exp: 'Half-turn receiving means you face goal as the ball arrives — saving one whole touch.' },
      { q: 'What does "placement over power" mean?', difficulty: 2, a: 1,
        opts: ['Soft shots are always better', 'Accuracy into corners beats blasting straight at the keeper', 'Power shots always miss', 'Goalkeepers prefer power shots'],
        exp: 'A placed shot into the corner is harder to save than a thunderbolt at the centre of goal.' },
      { q: 'When is the "far post finish" most effective?', difficulty: 3, a: 3,
        opts: ['Long range', 'Headers only', 'When very tired', 'When keeper has committed — place it to the vacated far post'],
        exp: 'Far post exploits keeper momentum — the post they\'ve committed away from is always open.' },
      { q: 'What does "getting your body over the ball" mean?', difficulty: 2, a: 0,
        opts: ['Leaning forward over the ball to keep it low and on target', 'Falling over the ball', 'A celebration', 'Heading the ball'],
        exp: 'Leaning over the ball keeps the shot down — leaning back sends it over the bar.' },
    ]
  },

  {
    id: 'f5', title: 'Defending Fundamentals', emoji: '🛡️',
    cat: 'Fundamentals', xp: 20, order: 5,
    desc: 'Master the core principles every player needs when defending.',
    questions: [
      { q: 'What is "jockeying"?', difficulty: 1, a: 0,
        opts: ['Staying goalside, balanced, slowing the attacker without diving in', 'Closing down at full sprint', 'Retreating behind your own goal line', 'Diving in at the first opportunity'],
        exp: 'Jockeying is patience — low, side-on, on your toes. Wait for the attacker\'s mistake.' },
      { q: 'When is the right moment to commit to a tackle?', difficulty: 2, a: 3,
        opts: ['Immediately', 'When the attacker is fastest', 'Never — always jockey', 'When the ball is slightly out of control or you are absolutely certain'],
        exp: 'Patience — wait for the heavy touch or the defender to show their direction before committing.' },
      { q: 'What does "staying goalside" mean?', difficulty: 1, a: 1,
        opts: ['Retreating fully behind your own goal line', 'Keeping yourself between the attacker and your goal', 'Marking tightly regardless of ball position', 'Tracking every run the attacker makes'],
        exp: 'Goalside means the attacker must go through you to get closer to goal.' },
      { q: 'What is "winning the second ball"?', difficulty: 2, a: 2,
        opts: ['Scoring a second goal', 'Playing better in the second half', 'Getting to the loose ball first after any challenge or clearance', 'A set piece tactic'],
        exp: 'Arriving first to the second ball wins passages of play and keeps the pressure on opponents.' },
      { q: 'The correct defensive body shape is...?', difficulty: 2, a: 0,
        opts: ['Side-on, knees bent, weight on toes, balanced', 'Facing straight on, standing tall', 'Facing away from the attacker', 'Arms stretched wide'],
        exp: 'Side-on and low puts you in a sprint-ready position to move in any direction.' },
      { q: 'What is "forcing the attacker onto their weak foot"?', difficulty: 3, a: 3,
        opts: ['Tackling their weaker leg', 'A foul technique', 'Used only against left-footed players', 'Positioning to steer them toward their less dominant foot'],
        exp: 'Smart defenders show opponents their weaker side — limiting their options dramatically.' },
      { q: 'A "recovering run" is used when...?', difficulty: 3, a: 1,
        opts: ['After being substituted', 'When beaten — sprinting to get back between the ball and goal', 'During warm-up only', 'After attacking runs only'],
        exp: 'When beaten, sprint back goalside immediately — every second counts.' },
    ]
  },

  // ── TACTICS ───────────────────────────────────────────────

  {
    id: 't1', title: 'Formations Explained', emoji: '📐',
    cat: 'Tactics', xp: 20, order: 6,
    desc: 'Understand how formations shape a team\'s attack and defence.',
    questions: [
      { q: 'In a 4-3-3, how many defenders?', difficulty: 1, a: 2,
        opts: ['3', '5', '4', '2'],
        exp: '4-3-3: 4 defenders, 3 midfielders, 3 forwards.' },
      { q: 'What does a "false 9" do?', difficulty: 3, a: 0,
        opts: ['Drops deep into midfield, creating space for runners behind', 'Plays as a traditional striker', 'Plays on the wing', 'Only defends set pieces'],
        exp: 'The false 9 confuses centre-backs — follow them and leave gaps, or let them receive freely in midfield.' },
      { q: 'A "high press" means...?', difficulty: 2, a: 3,
        opts: ['Only pressing in your half', 'Jumping to win aerial duels', 'Playing long balls', 'Pressing opponents aggressively in their own half'],
        exp: 'A high press wins the ball close to the opponent\'s goal — creating immediate danger.' },
      { q: 'What is a "back four"?', difficulty: 1, a: 1,
        opts: ['Four strikers', 'A defensive line of two centre-backs and two full-backs', 'Four goals in a row', 'The four weakest players'],
        exp: 'The back four — two CBs and two full-backs — is the most common defensive structure.' },
      { q: 'What does attacking "width" provide?', difficulty: 2, a: 2,
        opts: ['Nothing important', 'Makes pitch seem smaller', 'Stretches the defence, creating space centrally', 'Confuses the linesman'],
        exp: 'Width forces defenders to spread — bigger gaps open centrally for attackers.' },
      { q: 'In a 4-2-3-1, what do the "2" represent?', difficulty: 3, a: 0,
        opts: ['Two holding midfielders screening the defence', 'Two wingers', 'Two forwards', 'Two overlapping full-backs'],
        exp: 'The double pivot screens the back four — providing cover and two distribution options.' },
      { q: 'Key advantage of 3-5-2?', difficulty: 4, a: 3,
        opts: ['Numerical overload in attack with three dedicated forwards', 'Midfield overload with defensive solidity from three centre-backs', 'Packed central defence', 'Width from wing-backs plus three at the back for security'],
        exp: 'Three at the back with wing-backs gives both width AND defensive cover simultaneously.' },
    ]
  },

  {
    id: 't2', title: 'Pressing & Transitions', emoji: '⚡',
    cat: 'Tactics', xp: 25, order: 7,
    desc: 'Master the moments when possession changes — the most dangerous phases.',
    questions: [
      { q: 'What is a "trigger" for pressing?', difficulty: 2, a: 1,
        opts: ['The referee blowing for a foul', 'A pre-agreed cue signalling the whole team to press simultaneously', 'The attacking team completing five consecutive passes', 'The manager making a substitution'],
        exp: 'Press triggers make the press organised — everyone moves at once, not just one player chasing.' },
      { q: 'What is a "transition" in football?', difficulty: 1, a: 3,
        opts: ['Moving clubs', 'A substitution', 'Half-time', 'The split second when possession switches between teams'],
        exp: 'Transitions are the most dangerous moments — teams are between their shapes.' },
      { q: 'Why is immediate pressing after losing the ball valuable?', difficulty: 2, a: 0,
        opts: ['The opponent hasn\'t organised — highest chance of winning it back', 'It conserves energy better than dropping into shape', 'It keeps the crowd engaged', 'It prevents the goalkeeper distributing wide'],
        exp: 'Win the ball back in the first 5 seconds before opponents organise — Klopp\'s core principle.' },
      { q: 'What does "compactness" mean in defence?', difficulty: 2, a: 2,
        opts: ['Playing in a small stadium', 'Running in groups', 'Keeping team shape tight with short distances between lines', 'Standing near the sideline'],
        exp: 'Compact teams are hard to play through — no space between defensive and midfield lines.' },
      { q: 'A counter-attack is most effective launched when?', difficulty: 2, a: 1,
        opts: ['Already winning by 3', 'Immediately after winning the ball — opposition out of shape', 'During a corner', 'Last minute only'],
        exp: 'Counter-attacks devastate teams caught between attack and defence — transition speed is everything.' },
      { q: 'What does PPDA measure?', difficulty: 4, a: 3,
        opts: ['Passes Per Defensive Area', 'Player Performance Data Analysis', 'Points Per Draw Away', 'Passes Permitted per Defensive Action — lower means more pressing'],
        exp: 'PPDA measures pressing intensity — Liverpool under Klopp regularly recorded under 8 PPDA.' },
      { q: 'What is a "pressing trap"?', difficulty: 4, a: 2,
        opts: ['Pressing from behind to trap the ball against the sideline', 'A formation with two holding midfielders', 'Deliberately inviting the ball to a zone then surrounding the opponent', 'Pressing high to prevent goalkeeper distribution'],
        exp: 'Pressing traps lure the ball to where you\'re strongest — coordinated, not reactive.' },
    ]
  },

  {
    id: 't3', title: 'Set Pieces', emoji: '🎯',
    cat: 'Tactics', xp: 20, order: 8,
    desc: 'Understand how goals are created from dead-ball situations.',
    questions: [
      { q: 'What is a "near post run" at a corner?', difficulty: 2, a: 0,
        opts: ['A run to the post closest to the corner taker to flick or deflect on', 'Drifting to the back post for a whipped delivery', 'Positioning centrally on the six-yard line', 'A diagonal run from deep to attack the penalty spot'],
        exp: 'Near post runs create flick-ons and dangerous deflections the keeper can\'t reach.' },
      { q: 'Why do players stand tight in a defensive wall?', difficulty: 1, a: 3,
        opts: ['To intimidate the taker', 'Rules require it', 'Prevents them running', 'To cover as much of the goal as possible and eliminate gaps'],
        exp: 'Every gap in the wall is an invitation for the ball to fly through.' },
      { q: 'What is a "short corner"?', difficulty: 2, a: 1,
        opts: ['A corner whipped at the near post at low trajectory', 'Playing a short pass from the corner flag to draw defenders out', 'A routine where the taker squares to a third player', 'A corner awarded close to the goal line'],
        exp: 'Short corners disrupt organised defences — forcing them to make decisions and vacate zones.' },
      { q: 'Where do most headed goals from corners come from?', difficulty: 3, a: 2,
        opts: ['Far post area', 'Near post area', 'The penalty spot area', 'Edge of the box'],
        exp: 'Penalty spot deliveries cause the most chaos — perfect distance for a running header.' },
      { q: 'What is a "dummy run" at a set piece?', difficulty: 3, a: 3,
        opts: ['Running unintelligently', 'Running to the wrong position', 'Made by substitutes only', 'A deliberate decoy run to drag a defender away from the real target'],
        exp: 'Dummy runs create organised chaos — one defender follows the decoy, leaving the real runner free.' },
      { q: 'What is "zonal marking" at corners?', difficulty: 4, a: 0,
        opts: ['Players defending an area of space rather than a specific opponent', 'Assigning one defender per attacker', 'Only the goalkeeper tracks the near-post runner', 'Lining defenders along the six-yard line'],
        exp: 'Zonal marking means you own an area — attack any ball that enters it.' },
      { q: 'What is an "inswinging corner"?', difficulty: 3, a: 1,
        opts: ['A corner that curves away from goal', 'A corner with spin that curves toward the goal — creates uncertainty for keeper', 'A short corner routine', 'An illegal delivery'],
        exp: 'Inswinging corners curve toward goal — the keeper must decide early whether to come or stay.' },
    ]
  },

  // ── POSITION-SPECIFIC ─────────────────────────────────────

  {
    id: 's1', title: 'Striker: Movement & Finishing', emoji: '⚡',
    cat: 'Striker', xp: 30, order: 9,
    positions: ['Striker', 'All-Rounder'],
    desc: 'Elite movement and clinical finishing for centre-forwards.',
    questions: [
      { q: 'What is a "blindside run"?', difficulty: 2, a: 2,
        opts: ['Sprinting in behind along the touchline', 'A diagonal cut across the face of goal', 'Making a run where the defender cannot see you without turning', 'An overlap run by a full-back'],
        exp: 'Blindside runs exploit the defender\'s vision — you arrive in their blind spot before they can react.' },
      { q: 'What does "hold-up play" mean for a striker?', difficulty: 2, a: 0,
        opts: ['Receiving with back to goal, shielding, linking play for arriving teammates', 'Sprinting beyond the last defender repeatedly', 'Dropping deep into midfield to receive and turn', 'Pressing the goalkeeper'],
        exp: 'Hold-up play makes the striker the team\'s pivot — buying time for teammates to advance.' },
      { q: 'What is a "poacher\'s goal"?', difficulty: 1, a: 3,
        opts: ['A driven near-post finish', 'A header from a direct free kick', 'A penalty you won yourself', 'A close-range goal from a rebound or deflection'],
        exp: 'Poachers live in the six-yard box — instinct and positioning over technique.' },
      { q: 'Timing your run to stay onside requires...?', difficulty: 3, a: 1,
        opts: ['Being the fastest player on the pitch', 'Watching the last defender\'s position and moving the instant the ball is played', 'Starting every run from very deep', 'Always staying behind the ball'],
        exp: 'Great strikers time their runs off the last defender — the moment the ball is played, not before.' },
      { q: 'A "far post finish" is used when...?', difficulty: 2, a: 3,
        opts: ['Long range shooting only', 'Headers only', 'When very tired', 'The keeper has committed — place it to the vacated far post'],
        exp: 'Far post exploits keeper momentum — always look for the far post before shooting.' },
      { q: 'What is a striker\'s "movement off the ball"?', difficulty: 3, a: 1,
        opts: ['Standing still waiting for the ball', 'Constant purposeful movement dragging defenders out of position', 'Jogging slowly to save energy', 'Only moving when the captain instructs'],
        exp: 'The best strikers work hardest without the ball — creating space for themselves and teammates.' },
      { q: 'When a striker "drops into the hole", what does this mean?', difficulty: 4, a: 2,
        opts: ['Falling over', 'Running directly into the penalty area', 'Dropping into the space between midfield and defence to receive and turn', 'Playing in goal'],
        exp: 'Dropping into the hole pulls defenders out of position and creates danger elsewhere.' },
    ]
  },

  {
    id: 'm1', title: 'Midfielder: Vision & Press Resistance', emoji: '🎯',
    cat: 'Midfielder', xp: 30, order: 10,
    positions: ['Midfielder', 'All-Rounder'],
    desc: 'Develop the vision, awareness and composure of an elite midfielder.',
    questions: [
      { q: 'What does "scanning" mean in midfield?', difficulty: 1, a: 1,
        opts: ['Keeping eyes on the ball at all times', 'Regularly checking surroundings before receiving so you already know your next action', 'Constantly tracking runs from forwards', 'Monitoring the clock and score'],
        exp: 'Elite midfielders scan constantly — Xavi looked around up to 40 times per minute.' },
      { q: 'What is "press resistance"?', difficulty: 2, a: 3,
        opts: ['Committing opponents into pressing then bypassing with a long ball', 'Staying composed under pressure and finding the right pass or escape route', 'Dropping deeper to give teammates more time', 'Switching play immediately when pressed'],
        exp: 'Press resistance is composure under fire — the ability to receive and play under extreme pressure.' },
      { q: 'A "box-to-box" midfielder does...?', difficulty: 2, a: 0,
        opts: ['Contributes fully in both penalty boxes', 'Operates only between the two penalty areas', 'Drops into the defensive line when out of possession', 'Positions high up the pitch only'],
        exp: 'Box-to-box midfielders are engines — vast distances covered, contributing at both ends.' },
      { q: 'What is the "pivot" role?', difficulty: 3, a: 2,
        opts: ['A wide midfielder who cuts inside', 'A full-back who inverts to midfield', 'A holding midfielder who screens the defence and distributes calmly', 'A centre-forward who drops into midfield'],
        exp: 'The pivot protects the back four and distributes — Busquets, Casemiro, Fernandinho.' },
      { q: 'When should a midfielder shoot from outside the box?', difficulty: 3, a: 1,
        opts: ['Never', 'When in a good striking position — the threat forces the block to open space', 'Only in the last minute', 'When the keeper isn\'t looking'],
        exp: 'Long-range shooting threat forces the defensive block to spread, creating space inside.' },
      { q: 'What is a "double pivot"?', difficulty: 4, a: 3,
        opts: ['Two strikers playing alongside each other', 'Two central midfielders both pushing forward simultaneously', 'A crossing technique using both feet', 'Two holding midfielders alongside each other screening the defence'],
        exp: 'The double pivot gives double protection and two passing options at all times.' },
      { q: 'What does "dictating tempo" mean?', difficulty: 4, a: 2,
        opts: ['Running at high intensity to force the opposition to match you', 'Pressuring the referee for time', 'Controlling the pace of the game through deliberate pass selection and speed of play', 'Winning the ball back quickly always'],
        exp: 'The best midfielders control the game\'s rhythm — speeding up or slowing down with purpose.' },
    ]
  },

  {
    id: 'd1', title: 'Defender: Reading the Game', emoji: '🛡️',
    cat: 'Defender', xp: 30, order: 11,
    positions: ['Defender', 'All-Rounder'],
    desc: 'Develop the reading, organisation and leadership of a top centre-back.',
    questions: [
      { q: 'What is "anticipation" for a defender?', difficulty: 2, a: 3,
        opts: ['Tracking the nearest forward at all times', 'Fouling attackers early before they build pace', 'Guessing and committing early', 'Reading the play before it happens and positioning accordingly'],
        exp: 'Great defenders are already in position — two passes ahead of where the ball is going.' },
      { q: 'Why should centre-backs communicate constantly?', difficulty: 1, a: 0,
        opts: ['To organise the defensive line, alert teammates, and call for the ball', 'To put psychological pressure on strikers', 'So the goalkeeper knows when to distribute long', 'To signal to the referee when opponents are offside'],
        exp: 'The CB is the team\'s organiser — voice controls the defensive line.' },
      { q: 'What is an "aerial duel"?', difficulty: 1, a: 1,
        opts: ['A fight during the game', 'A contest to win a headed ball', 'A type of free kick', 'A bicycle kick goal'],
        exp: 'Winning aerial duels requires timing and body position — not just height.' },
      { q: 'When is it right to step out from the defensive line?', difficulty: 3, a: 2,
        opts: ['Never', 'Only at set pieces', 'When the opponent receives with their back to goal — step and win it high', 'Every time the ball is played forward'],
        exp: 'Stepping onto a turned player wins the ball high up the pitch and eliminates the attack.' },
      { q: 'What does "playing an offside trap" require?', difficulty: 3, a: 3,
        opts: ['Individual pace', 'One very fast defender', 'The goalkeeper\'s signal only', 'Total coordination — every defender steps up at the exact same moment'],
        exp: 'The offside trap requires absolute synchronisation — one defender late and it fails.' },
      { q: 'What is "cover shadowing"?', difficulty: 4, a: 0,
        opts: ['Positioning your body to block the passing lane to a specific opponent without marking them directly', 'Staying directly behind your marker', 'Moving alongside the attacker to force them wide', 'Dropping into a narrow shape'],
        exp: 'Cover shadowing removes an opponent from the game without engaging them directly.' },
      { q: 'What is "defensive shape"?', difficulty: 3, a: 1,
        opts: ['Physical attributes needed to be an effective defender', 'The organised positioning of the defensive unit — distances between players and lines', 'The starting formation at kick-off', 'Each defender\'s personal style of holding a 1v1'],
        exp: 'Defensive shape is collective — short distances, coordinated movement, communicating constantly.' },
    ]
  },

  {
    id: 'g1', title: 'Goalkeeper: Saves & Organisation', emoji: '🧤',
    cat: 'Goalkeeper', xp: 30, order: 12,
    positions: ['Goalkeeper', 'All-Rounder'],
    desc: 'Develop the technique, positioning and leadership of a modern goalkeeper.',
    questions: [
      { q: 'What is the correct "ready position"?', difficulty: 1, a: 2,
        opts: ['Sitting on goal line', 'Arms crossed standing still', 'On toes, slightly forward-leaning, hands up, weight balanced', 'Crouching very low'],
        exp: 'The ready position allows explosive movement in any direction instantly.' },
      { q: 'For a close-range shot, the best technique is...?', difficulty: 2, a: 0,
        opts: ['Get your whole body behind the ball', 'React to one side and commit fully before the shot', 'Position at the near post only', 'Take a step toward the ball to reduce the angle'],
        exp: 'Close-range shots need the whole body as a barrier — hands alone are not enough.' },
      { q: '"Narrowing the angle" means...?', difficulty: 2, a: 3,
        opts: ['Positioning tight to the near post', 'Moving to one side before the ball is struck', 'Signalling to a defender to close down', 'Coming off your line toward the attacker to reduce the visible goal'],
        exp: 'As you advance toward the attacker, the visible goal shrinks dramatically from their perspective.' },
      { q: 'What is "distribution" for a goalkeeper?', difficulty: 2, a: 1,
        opts: ['The ability to save from close range with feet', 'How accurately and intelligently you restart play to launch attacks', 'A technique used at set pieces for crosses', 'Directing the defensive wall at free kicks'],
        exp: 'Modern goalkeepers are the first playmakers — distribution quality is as important as shot-stopping.' },
      { q: 'What does "set for a penalty" mean?', difficulty: 2, a: 2,
        opts: ['Choosing a corner early', 'Setting up a camera', 'Getting into ready position — centred on toes — before the kick', 'Distracting the taker by moving'],
        exp: 'Setting well gives you the best possible base to react — movement from a poor set costs you.' },
      { q: 'What is "sweeper-keeper" play?', difficulty: 3, a: 3,
        opts: ['Staying on the goal line at all times', 'A penalty technique', 'A specific distribution style', 'Coming off the line proactively to deal with through balls and act as an extra defender'],
        exp: 'The sweeper-keeper model extends the defensive line — Neuer brought it to global attention.' },
      { q: 'What is "footwork" in goalkeeping?', difficulty: 3, a: 0,
        opts: ['Precise quick foot movements to position correctly before and after saves', 'Using feet to save shots that would otherwise need a full dive', 'Kicking the ball long to relieve pressure', 'How quickly a keeper gets to the near post'],
        exp: 'Good footwork means rarely needing to dive unnecessarily — positioning does the work.' },
    ]
  },

  // ── RULES ─────────────────────────────────────────────────

  {
    id: 'r1', title: 'The Laws of Football', emoji: '📋',
    cat: 'Rules', xp: 15, order: 13,
    desc: 'Know the rules of the game inside out.',
    questions: [
      { q: 'How many players on the pitch per team?', difficulty: 1, a: 3,
        opts: ['9', '10', '12', '11'],
        exp: '11 players per side — a game can continue with a minimum of 7 players.' },
      { q: 'A goal kick is awarded when...?', difficulty: 1, a: 0,
        opts: ['The attacking team puts the ball over the goal line without scoring', 'The defending team deliberately plays behind the goal line', 'The goalkeeper catches a back-pass inside the area', 'The ball crosses the goal line from a direct free kick'],
        exp: 'Goal kick: the attacking team last touched the ball before it crossed the goal line without a goal.' },
      { q: 'How long is a standard half?', difficulty: 1, a: 2,
        opts: ['30 minutes', '40 minutes', '45 minutes', '60 minutes'],
        exp: '45 minutes per half, plus stoppage time added by the referee.' },
      { q: 'When is a handball offence committed?', difficulty: 2, a: 1,
        opts: ['Any time ball touches any part of the arm', 'When ball touches the hand deliberately or in an unnatural position that makes the body bigger', 'Only when the player is actively reaching for the ball', 'Only when it directly prevents a goal'],
        exp: 'Handball requires context — deliberate use or an unnatural arm position that makes the body bigger.' },
      { q: 'When is a player in an offside position?', difficulty: 2, a: 3,
        opts: ['When in the opposition half at all', 'When any scoring body part is closer to goal than both ball AND second-to-last defender', 'When positioned behind the goalkeeper but ahead of other defenders', 'When the player is ahead of the ball at the moment a teammate passes'],
        exp: 'Offside: ahead of both the ball and the second-to-last defender at the moment the ball is played.' },
      { q: 'What is a "direct free kick"?', difficulty: 2, a: 0,
        opts: ['A free kick where the ball can go directly into goal without another touch', 'A free kick where a teammate must touch it first', 'Any free kick in your own half', 'A quickly taken free kick'],
        exp: 'Direct free kicks can score without needing another player to touch the ball first.' },
      { q: 'What does "advantage" mean when the referee waves play on?', difficulty: 3, a: 1,
        opts: ['Home team always has advantage', 'Referee lets play continue because stopping would disadvantage the fouled team', 'The team ahead has advantage', 'A rule about extra time'],
        exp: 'Advantage means the referee waves play on so the fouled team keeps momentum.' },
    ]
  },

  {
    id: 'r2', title: 'Referee Signals & Decisions', emoji: '🟨',
    cat: 'Rules', xp: 15, order: 14,
    desc: 'Understand what referees are signalling and why.',
    questions: [
      { q: 'A yellow card means...?', difficulty: 1, a: 1,
        opts: ['Excellent play', 'A caution — two yellows in one game equals a red card and dismissal', 'The game is paused', 'A goal has been disallowed'],
        exp: 'Yellow = caution. Two in one game = red card and dismissal.' },
      { q: 'VAR stands for...?', difficulty: 1, a: 3,
        opts: ['Very Accurate Referee', 'Visual Alert Review', 'Visiting Assistant Rules', 'Video Assistant Referee'],
        exp: 'VAR reviews goals, penalties, red cards and cases of mistaken identity.' },
      { q: 'What does the referee signal for a penalty?', difficulty: 1, a: 0,
        opts: ['Pointing clearly to the penalty spot', 'Both arms raised', 'Waving play on', 'Showing a yellow card to the keeper'],
        exp: 'Pointing to the penalty spot is universal and unambiguous.' },
      { q: 'Stoppage time is added for...?', difficulty: 1, a: 2,
        opts: ['When a team is losing', 'Goals only', 'Time lost for stoppages — injuries, substitutions, goals, VAR reviews', 'Weather delays only'],
        exp: 'Stoppage time compensates for all stoppages that occurred during the half.' },
      { q: 'DOGSO results in...?', difficulty: 3, a: 1,
        opts: ['A yellow card only', 'A red card — denying an obvious goal-scoring opportunity', 'An automatic penalty', 'A formal warning'],
        exp: 'DOGSO is a red card offence — denying a clear run on goal by fouling is one of football\'s most serious offences.' },
      { q: 'What is "simulation" (diving)?', difficulty: 2, a: 3,
        opts: ['A legal feinting technique', 'Only illegal in the penalty area', 'Always a red card', 'Deliberately falling to deceive the referee — a yellow card offence'],
        exp: 'Simulation earns a yellow card — referees are instructed to card it consistently.' },
      { q: 'What does the referee signal for offside?', difficulty: 2, a: 0,
        opts: ['The assistant raises the flag vertically then indicates the position', 'Blowing the whistle only', 'Pointing to the spot', 'A red flag is raised'],
        exp: 'The assistant referee raises the flag then indicates the position (near, middle, far post).' },
    ]
  },

  // ── PRO KNOWLEDGE ─────────────────────────────────────────

  {
    id: 'p1', title: 'Football IQ: Pro Concepts', emoji: '🧠',
    cat: 'Pro Knowledge', xp: 30, order: 15,
    desc: 'Understand the tactical and analytical concepts used at the highest level.',
    questions: [
      { q: 'What does "Expected Goals (xG)" measure?', difficulty: 2, a: 2,
        opts: ['Total goals scored', 'A player\'s historical goal-scoring record', 'The probability that a specific shot results in a goal based on position, angle and assist type', 'Goals disallowed by VAR'],
        exp: 'xG tells you whether a team deserved to score more or fewer goals.' },
      { q: 'What is "positional play" (juego de posición)?', difficulty: 3, a: 0,
        opts: ['Intelligent occupation of space creating numerical and positional advantages', 'Playing only in your designated position', 'A rigid formation', 'A type of dribbling'],
        exp: 'Juego de posición — Cruyff, Guardiola — dominates through superior positioning rather than direct duels.' },
      { q: 'What does PPDA measure?', difficulty: 4, a: 2,
        opts: ['Passes Per Defensive Area', 'Points Per Draw Away', 'Passes Permitted per Defensive Action — lower means more intense pressing', 'Player Performance Data Analysis'],
        exp: 'PPDA measures pressing intensity — the lower the number, the more aggressively a team presses.' },
      { q: 'What is a "half-space"?', difficulty: 3, a: 1,
        opts: ['Playing with five attackers', 'The zone between winger and centre-forward — diagonally dangerous and hardest for defenders to cover', 'The half-time room', 'Playing only in opponent\'s half'],
        exp: 'Half-spaces are the most dangerous attacking zones — players there can shoot, play in behind, or combine.' },
      { q: 'What does "overloading a flank" mean?', difficulty: 3, a: 2,
        opts: ['Having too many players illegally', 'A foul technique', 'Getting more players than opponents in one wide channel to create a numerical advantage', 'Running along the touchline'],
        exp: 'Flank overloads create 2v1 or 3v2 situations — mathematically very hard to defend.' },
      { q: 'What is "vertical compactness"?', difficulty: 4, a: 3,
        opts: ['Having tall players', 'A gym exercise', 'Playing with a tall striker', 'Short distances between the defensive and midfield lines — no space between them'],
        exp: 'Vertical compactness means no space between lines — opponents cannot play through the team.' },
      { q: 'What does "progressive passing" measure?', difficulty: 4, a: 0,
        opts: ['Passes moving the ball significantly closer to the opponent\'s goal', 'Passing while running', 'Passing to the most expensive player', 'Total passes made'],
        exp: 'Progressive passing separates safe sideways movement from genuine attacking intent.' },
    ]
  },

  {
    id: 'p2', title: 'World Football: History & Icons', emoji: '🌍',
    cat: 'Pro Knowledge', xp: 20, order: 16,
    desc: 'Know the legends, moments and history that shaped the beautiful game.',
    questions: [
      { q: 'Who won the World Cup as player AND manager?', difficulty: 2, a: 1,
        opts: ['Pelé', 'Franz Beckenbauer', 'Johan Cruyff', 'Ronaldo R9'],
        exp: 'Beckenbauer won the 1974 World Cup as captain and 1990 as manager — the only person to achieve both.' },
      { q: 'Which club developed "Total Football"?', difficulty: 2, a: 3,
        opts: ['Bayern Munich', 'Liverpool FC', 'FC Barcelona', 'Ajax Amsterdam'],
        exp: 'Ajax in the 1970s under Michels and Cruyff — every player could play every position.' },
      { q: 'How many World Cups has Brazil won?', difficulty: 1, a: 0,
        opts: ['5', '4', '3', '6'],
        exp: 'Brazil leads all nations with 5 World Cup titles: 1958, 1962, 1970, 1994 and 2002.' },
      { q: 'What year was the Premier League founded?', difficulty: 2, a: 2,
        opts: ['1985', '1988', '1992', '1996'],
        exp: 'The Premier League launched in 1992 — the BSkyB TV deal transformed English football forever.' },
      { q: 'What is the "Cruyff Turn"?', difficulty: 2, a: 1,
        opts: ['A type of header', 'Faking to pass then dragging the ball behind the standing leg and turning 180 degrees', 'A defensive technique', 'A free kick technique'],
        exp: 'Cruyff unveiled this at the 1974 World Cup against Sweden — taught in academies worldwide.' },
      { q: 'Which nation popularised the 4-4-2?', difficulty: 3, a: 2,
        opts: ['Brazil', 'Italy', 'England', 'Netherlands'],
        exp: 'England popularised 4-4-2 — Alf Ramsey\'s 1966 World Cup team and subsequent English clubs defined the system.' },
      { q: 'What was significant about Hungary\'s 6-3 win at Wembley in 1953?', difficulty: 4, a: 0,
        opts: ['England\'s first ever home defeat to foreign opposition', 'The first World Cup final', 'The first televised match', 'The first floodlit match'],
        exp: 'Hungary\'s win shattered the myth of English football superiority — Hidegkuti\'s false 9 role was revolutionary.' },
    ]
  },

];

// ─── AUTO-MERGE from batch files ──────────────────────────────
if (typeof BATCH2_CHAPTERS !== 'undefined') {
  BATCH2_CHAPTERS.forEach(ch => {
    if (!ALL_CHAPTERS.find(c => c.id === ch.id)) ALL_CHAPTERS.push(ch);
  });
}
if (typeof BATCH3_CHAPTERS !== 'undefined') {
  BATCH3_CHAPTERS.forEach(ch => {
    if (!ALL_CHAPTERS.find(c => c.id === ch.id)) ALL_CHAPTERS.push(ch);
  });
}
if (typeof SUPERSTAR_CHAPTERS !== 'undefined') {
  SUPERSTAR_CHAPTERS.forEach(ch => {
    if (!ALL_CHAPTERS.find(c => c.id === ch.id)) ALL_CHAPTERS.push(ch);
  });
}
if (typeof GOAT_CHAPTERS !== 'undefined') {
  GOAT_CHAPTERS.forEach(ch => {
    if (!ALL_CHAPTERS.find(c => c.id === ch.id)) ALL_CHAPTERS.push(ch);
  });
}
if (typeof CAREER_CHAPTERS !== 'undefined') {
  CAREER_CHAPTERS.forEach(ch => {
    if (!ALL_CHAPTERS.find(c => c.id === ch.id)) ALL_CHAPTERS.push(ch);
  });
}

// Sort by order
ALL_CHAPTERS.sort((a, b) => (a.order || 99) - (b.order || 99));

// Helper functions
function getChapterById(id) {
  return ALL_CHAPTERS.find(c => c.id === id) || null;
}

function getChaptersForPosition(position) {
  return ALL_CHAPTERS.filter(c => !c.positions || c.positions.includes(position))
    .sort((a, b) => (a.order || 99) - (b.order || 99));
}

function getTotalQuestionCount() {
  return ALL_CHAPTERS.reduce((t, c) => t + (c.questions ? c.questions.length : 0), 0);
}

console.log('PitchIQ data.js loaded —', ALL_CHAPTERS.length, 'chapters,', getTotalQuestionCount(), 'questions');
