'use strict';

// ============================================================
//  PitchIQ — data-expansion.js
//  Question expansion pack — fills gaps in every chapter to
//  reach 12 questions minimum, balanced difficulty d1→d4,
//  age-appropriate language at each difficulty level.
//
//  Language guide:
//    d1 — Simple, friendly, short sentences. Under-9 readable.
//    d2 — Introduces football words in context. Age 9-11.
//    d3 — Full football vocabulary, tactical situations. Age 12+.
//    d4 — Nuanced, analytical, expert level. Age 14+.
//
//  Correct answer (a:) is distributed across 0-3 intentionally.
// ============================================================

var EXPANSION_QUESTIONS = {

  // ── f1: Ball Control Basics ───────────────────────────────
  f1: [
    { q: 'What do you use to stop the ball when it rolls along the ground?',
      difficulty: 1, a: 1,
      opts: ['Your head', 'The sole or inside of your foot', 'Your knee', 'Your shoulder'],
      exp: 'The sole and inside of the foot give the most control on a rolling ball — biggest surface, softest touch.' },
    { q: 'If the ball is coming fast at your feet, what should you do?',
      difficulty: 1, a: 2,
      opts: ['Jump over it', 'Step back quickly', 'Relax your foot to take the pace off', 'Kick it away'],
      exp: 'Relaxing the receiving foot cushions the ball — tight muscles mean the ball bounces away.' },
    { q: 'Why is your first touch so important?',
      difficulty: 1, a: 0,
      opts: ['It sets up your next move before defenders can react', 'It scores goals', 'It wins free kicks', 'It tires out the defender'],
      exp: 'A good first touch gives you time and space — a bad one lets the defender win the ball.' },
    { q: 'What does it mean to "take the ball on the half-turn"?',
      difficulty: 2, a: 3,
      opts: ['Spinning 360 degrees', 'Passing with the outside of the foot', 'Heading the ball sideways', 'Receiving while already facing the direction you want to go'],
      exp: 'Receiving on the half-turn means your body is already side-on — you can play forward or backward instantly.' },
    { q: 'Which part of the foot gives the most power but least control?',
      difficulty: 2, a: 1,
      opts: ['Inside of the foot', 'Toe', 'Sole', 'Outside of the foot'],
      exp: 'The toe hits a tiny area of the ball — power yes, accuracy and control no.' },
  ],

  // ── f2: Passing Principles ────────────────────────────────
  f2: [
    { q: 'What does a "short pass" usually look like?',
      difficulty: 1, a: 2,
      opts: ['A big kick up the pitch', 'A header to a teammate', 'A ground pass to someone close by', 'A throw-in'],
      exp: 'Short passes keep the ball low and close — easier to control and harder for defenders to intercept.' },
    { q: 'When should you NOT pass forward?',
      difficulty: 1, a: 3,
      opts: ['When you are in your own half', 'When it is raining', 'When your team is winning', 'When a defender is standing right in the path'],
      exp: 'Passing into a defender gives them the ball — always check the pass is clear before playing it.' },
    { q: 'What is the purpose of a "back pass" to your goalkeeper?',
      difficulty: 2, a: 0,
      opts: ['To reset and restart the attack safely', 'To waste time always', 'To earn a free kick', 'It is never a good idea'],
      exp: 'A back pass resets possession under pressure — the keeper becomes an extra player to build from.' },
    { q: 'What does "playing out of pressure" mean?',
      difficulty: 3, a: 2,
      opts: ['Kicking long when defenders press', 'Dribbling through three players', 'Using short passes to move the ball away from pressing opponents', 'Holding the ball and drawing a foul'],
      exp: 'Playing out of pressure uses passing triangles to beat the press without risking long balls.' },
    { q: 'Why does passing speed matter as much as direction?',
      difficulty: 3, a: 1,
      opts: ['Referees time passes for fairness', 'A slow pass gives defenders time to intercept or press the receiver', 'Faster passes are worth more XP', 'Speed only matters for shots'],
      exp: 'A perfectly placed but slow pass telegraphs your intention — elite passers disguise and vary pace deliberately.' },
  ],

  // ── f3: Dribbling & Beating Players ──────────────────────
  f3: [
    { q: 'How close should the ball be when you dribble?',
      difficulty: 1, a: 0,
      opts: ['Very close to your feet so no one can take it', 'As far ahead as possible', 'Behind you', 'At knee height'],
      exp: 'Keep the ball close — too far ahead and a defender steps in; too close and you trip over it.' },
    { q: 'What is a "feint" in football?',
      difficulty: 1, a: 3,
      opts: ['A type of pass', 'A goal celebration', 'A foul', 'A fake movement to trick the defender'],
      exp: 'A feint makes the defender think you are going one way — then you go the other way.' },
    { q: 'When is the BEST time to try to dribble past someone?',
      difficulty: 2, a: 1,
      opts: ['In your own penalty area', 'When the defender is off balance or moving backwards', 'When you are surrounded by three players', 'When the ball is wet'],
      exp: 'An off-balance defender cannot shift their weight quickly — that half-second is your window.' },
    { q: 'What does "dribbling into a corner" usually mean for your team?',
      difficulty: 2, a: 2,
      opts: ['You will score a great goal', 'The referee will stop play', 'You are likely to lose the ball in a dangerous area', 'It earns a corner kick'],
      exp: 'Dribbling into corners is a common youth mistake — you lose the angle to pass and defenders can double up.' },
    { q: 'What is the "Cruyff turn" designed to do tactically?',
      difficulty: 3, a: 3,
      opts: ['Score from tight angles', 'Win headers', 'Beat the offside trap', 'Change direction completely by dragging the ball behind the standing leg'],
      exp: 'Cruyff created it in the 1974 World Cup to change direction 180 degrees — pulling the ball behind his leg left the defender stranded.' },
  ],

  // ── f4: Shooting Technique ────────────────────────────────
  f4: [
    { q: 'Where should you usually aim when you shoot?',
      difficulty: 1, a: 2,
      opts: ['Straight at the goalkeeper', 'As high as possible', 'Low and into the corners', 'Over the crossbar'],
      exp: 'Low corner shots are hardest for goalkeepers to reach — they have to get down and across quickly.' },
    { q: 'What part of the foot is best for a powerful, accurate shot?',
      difficulty: 1, a: 1,
      opts: ['The toe', 'The laces (top of the foot)', 'The heel', 'The sole'],
      exp: 'Striking with the laces gives a solid contact point — toe pokes lose accuracy, heels lose power.' },
    { q: 'Why do you lean back when you shoot and the ball goes over the bar?',
      difficulty: 2, a: 3,
      opts: ['You are tired', 'The pitch is uneven', 'The ball is flat', 'Your foot goes underneath the ball, sending it upward'],
      exp: 'Leaning back angles the boot to strike the lower half of the ball — the contact pops it up instead of through.' },
    { q: 'What is "placing" a shot rather than "hitting" it?',
      difficulty: 2, a: 0,
      opts: ['Using less power but more accuracy to guide the ball into a specific area', 'Always shooting first time', 'Using your weaker foot', 'Shooting from distance only'],
      exp: 'Placing uses the inside of the foot with controlled power — elite strikers know when to place and when to hit.' },
    { q: 'Why is the near post a useful target against an onrushing goalkeeper?',
      difficulty: 3, a: 2,
      opts: ['It is always unguarded', 'Referees award bonus goals near post', 'The keeper has least time to react when moving to cover the far post', 'The crossbar is lower there'],
      exp: 'When a keeper rushes out and dives to one side, the near post is the fastest route to goal — they cannot change direction in time.' },
  ],

  // ── f5: Defending Fundamentals ────────────────────────────
  f5: [
    { q: 'What does a defender try to do first — tackle or block the attacker\'s path?',
      difficulty: 1, a: 3,
      opts: ['Tackle immediately', 'Shout for help', 'Move to the side', 'Get between the attacker and the goal'],
      exp: 'Getting goal-side is the first job — position first, tackle when the moment is right.' },
    { q: 'What is "jockeying" a player?',
      difficulty: 1, a: 1,
      opts: ['Celebrating a tackle', 'Moving backwards slowly, staying close, waiting for the right moment', 'Pushing the attacker', 'Calling for offside'],
      exp: 'Jockeying delays the attacker and waits for them to make a mistake — don\'t dive in.' },
    { q: 'What does it mean to "show" an attacker down the line?',
      difficulty: 2, a: 0,
      opts: ['Angle your body so they can only go towards the touchline', 'Point at the linesman', 'Let them run past you', 'Give them the ball deliberately'],
      exp: 'Showing down the line steers attackers away from goal — they can only cross or go backward.' },
    { q: 'Why do defenders communicate by calling names or "man on"?',
      difficulty: 2, a: 2,
      opts: ['To confuse the attacker', 'To entertain the crowd', 'To help teammates who cannot see pressure approaching from behind', 'It is a requirement in the laws'],
      exp: 'Ball-playing teammates cannot see behind them — defenders communicate what they can\'t see.' },
    { q: 'What is the danger of "ball-watching" as a centre-back?',
      difficulty: 3, a: 3,
      opts: ['You might trip', 'The referee might book you', 'You waste energy', 'You lose track of the striker making a run behind you'],
      exp: 'Ball-watching is a classic centre-back error — always check your striker\'s position while tracking the ball.' },
  ],

  // ── t1: Formations Explained ──────────────────────────────
  t1: [
    { q: 'In a 4-3-3 formation, how many players are in the attack?',
      difficulty: 1, a: 2,
      opts: ['One', 'Two', 'Three', 'Four'],
      exp: 'The last number is always the forwards — 4-3-3 means four defenders, three midfielders, three forwards.' },
    { q: 'Which formation uses five defenders?',
      difficulty: 1, a: 1,
      opts: ['4-4-2', '5-3-2', '4-3-3', '3-4-3'],
      exp: 'A 5-3-2 has five defenders — usually three centre-backs and two wing-backs who can attack and defend.' },
    { q: 'What does a "flat four" defensive line mean?',
      difficulty: 2, a: 3,
      opts: ['Four players attacking together', 'Four goalkeepers in training', 'A set piece routine', 'Four defenders positioned in a straight horizontal line'],
      exp: 'A flat back four move together as a unit — staying level maintains the offside trap and closes gaps.' },
    { q: 'What is a "diamond" midfield shape?',
      difficulty: 2, a: 0,
      opts: ['Four midfielders in a diamond: one holding, two wide, one attacking', 'A 4-4-2 with wingers', 'Three strikers', 'A special set piece pattern'],
      exp: 'A midfield diamond (4-1-2-1) has a defensive anchor, two box-to-box players, and an attacking midfielder at the tip.' },
    { q: 'Why might a manager switch from 4-3-3 to 5-4-1 during a match?',
      difficulty: 3, a: 2,
      opts: ['Because the pitch is wet', 'To win more corners', 'To protect a lead by adding an extra defender and becoming harder to break down', 'To confuse the referee'],
      exp: 'Switching to a back five protects a lead — the extra defender reduces space behind the defensive line.' },
  ],

  // ── t2: Pressing & Transitions ───────────────────────────
  t2: [
    { q: 'What does it mean when a team "presses" the other team?',
      difficulty: 1, a: 1,
      opts: ['They push players from behind', 'They run toward the player with the ball to win it back quickly', 'They take long shots', 'They waste time'],
      exp: 'Pressing means chasing the ball aggressively to force mistakes — it is a team action, not one player alone.' },
    { q: 'What is a "press trigger"?',
      difficulty: 2, a: 3,
      opts: ['A fast counter-attack signal', 'A set piece routine', 'The whistle blown by the referee', 'A moment — like a bad touch or back pass — that tells teammates to press immediately'],
      exp: 'Press triggers are pre-agreed signals — a heavy touch or back pass tells the whole team to hunt together.' },
    { q: 'What does "high press" mean?',
      difficulty: 2, a: 0,
      opts: ['Pressing the opponent very high up the pitch, near their goal', 'Jumping to win headers', 'A long-ball tactic', 'Pressuring the referee'],
      exp: 'High pressing wins the ball in dangerous positions — if you win it 30 metres from goal the chance is immediate.' },
    { q: 'Why does a team NOT press every single moment of the game?',
      difficulty: 3, a: 2,
      opts: ['The referee does not allow it', 'It is against the rules for more than 45 minutes', 'Pressing is physically exhausting — periods of mid-block recovery are needed', 'Only the striker is allowed to press'],
      exp: 'Klopp\'s Liverpool and Guardiola\'s City press in organised bursts — unsynchronised pressing is worse than no press.' },
    { q: 'What is "gegenpressing" (counter-pressing)?',
      difficulty: 3, a: 3,
      opts: ['Pressing only when losing', 'A German word for zonal marking', 'Playing long balls on the counter', 'Winning the ball back within seconds of losing it, before the opponent organises'],
      exp: 'Jurgen Klopp popularised gegenpressing — the 5-6 seconds after losing the ball is the best moment to win it back because the opponent is disorganised.' },
  ],

  // ── t3: Set Pieces ────────────────────────────────────────
  t3: [
    { q: 'When does the attacking team get a corner kick?',
      difficulty: 1, a: 2,
      opts: ['When the goalkeeper saves a shot', 'When the ball goes out for a throw-in', 'When a defender touches the ball last before it goes over the goal line', 'When a foul is committed'],
      exp: 'A corner is awarded when a defender puts the ball behind their own goal line without scoring.' },
    { q: 'From a corner kick, where are the two most common delivery targets?',
      difficulty: 2, a: 1,
      opts: ['The goalkeeper and the penalty spot', 'Near post and far post', 'The touchline and the D', 'The centre circle'],
      exp: 'Near post flicks and far post runs are the two most common corner attack patterns — they attack the goalkeeper from different directions.' },
    { q: 'What does "in-swinging" mean for a corner or free kick delivery?',
      difficulty: 2, a: 3,
      opts: ['A high bouncing ball', 'A low driven cross', 'A ball that curves away from the goal', 'A ball that curves toward the goal and the goalkeeper'],
      exp: 'An in-swinger curves into the goal area — dangerous because it moves toward goal and is hard for goalkeepers to claim under pressure.' },
    { q: 'Why is "zonal marking" used at set pieces by some teams?',
      difficulty: 3, a: 0,
      opts: ['Players defend areas rather than individuals — making it harder to be dragged out of position by clever runs', 'It reduces the number of players needed', 'It was required by UEFA rules', 'The goalkeeper can take free kicks in zonal systems'],
      exp: 'Zonal marking stops attackers from dragging defenders out of shape — but it requires perfect timing and coordination.' },
    { q: 'Statistics show that what percentage of goals in elite football come from set pieces?',
      difficulty: 4, a: 2,
      opts: ['About 10%', 'About 20%', 'Around 30-40%', 'Over 60%'],
      exp: 'Research consistently shows 30-40% of elite goals originate from set pieces — teams like Brentford and Atletico Madrid weaponise this.' },
  ],

  // ── s1: Striker: Movement & Finishing ────────────────────
  s1: [
    { q: 'What is the striker\'s most important job when their team has the ball?',
      difficulty: 1, a: 3,
      opts: ['Stay near the centre circle', 'Mark the goalkeeper', 'Run backwards to defend', 'Make runs to create space for themselves or teammates'],
      exp: 'A striker\'s movement creates chances even when they don\'t touch the ball — good runs pull defenders out of position.' },
    { q: 'What does "holding up the ball" mean for a striker?',
      difficulty: 2, a: 0,
      opts: ['Shielding the ball from a defender while teammates catch up', 'Holding the ball with your hands', 'Stopping play', 'Kicking the ball as high as possible'],
      exp: 'Hold-up play gives teammates time to support — use your body as a shield, back to goal, then lay it off.' },
    { q: 'What is a "third-man run" in the context of a striker?',
      difficulty: 3, a: 2,
      opts: ['A third substitute running on the pitch', 'The goalkeeper joining attacks', 'Running into space while two others combine — the striker arrives late and unmarked', 'A dummy run designed to earn a free kick'],
      exp: 'Third-man runs are almost invisible to defenders — the striker leaves no ball to track, so defenders lose them.' },
    { q: 'Why do elite strikers rarely "wait" for the perfect moment before shooting?',
      difficulty: 3, a: 1,
      opts: ['They are too impatient', 'Hesitation allows defenders to recover and goalkeepers to set — the first opportunity is usually the best', 'Shooting first time is always wrong', 'Referees give penalties for waiting'],
      exp: 'Van Nistelrooy, Shearer, Kane — all are decisive. The fraction of a second you "check" costs the goal.' },
    { q: 'What does the xG (expected goals) metric tell you about a striker\'s chance quality?',
      difficulty: 4, a: 3,
      opts: ['How many goals they have scored', 'How fast they run', 'Their assist total', 'The probability of scoring based on the location, angle, and type of shot'],
      exp: 'xG above 0.8 means the striker is getting into positions where they should score — a striker consistently below their xG may be unlucky or technically weak in front of goal.' },
  ],

  // ── m1: Midfielder: Vision & Press Resistance ─────────────
  m1: [
    { q: 'What does a midfielder do when they receive the ball?',
      difficulty: 1, a: 1,
      opts: ['Always pass backward', 'Look up and decide quickly — pass, drive forward, or hold', 'Dribble toward the goalkeeper', 'Stop and wait'],
      exp: 'Good midfielders make fast decisions — look before the ball arrives, then act immediately.' },
    { q: 'What does "press resistance" mean for a midfielder?',
      difficulty: 2, a: 2,
      opts: ['Staying fit while pressing', 'A defensive position', 'The ability to receive, control, and keep the ball when defenders are closing quickly', 'Resisting the urge to press opponents'],
      exp: 'Elite midfielders like Busquets, De Bruyne, and Rice rarely give the ball away under pressure — they use body positioning and quick feet.' },
    { q: 'What is the role of the "number 6" in most modern systems?',
      difficulty: 2, a: 3,
      opts: ['The right winger', 'The goalscoring midfielder', 'The attacking playmaker', 'The defensive midfielder who screens the back line and recycles possession'],
      exp: 'The 6 position (defensive midfielder) protects the defence, wins second balls, and distributes simply — Rodri and Fabinho are elite examples.' },
    { q: 'Why does a midfielder scan before receiving?',
      difficulty: 3, a: 0,
      opts: ['To know where teammates and opponents are before the ball arrives — so the decision is already made', 'To look for the referee', 'To check the scoreboard', 'To tire out defenders by moving their head'],
      exp: 'Scanning is a trainable habit — players who scan 2-3 seconds before receiving have more time on the ball because their brain has already processed the picture.' },
    { q: 'What does "playing between the lines" mean for an attacking midfielder?',
      difficulty: 4, a: 1,
      opts: ['Playing near the touchline', 'Positioning in the space between the opponent\'s defensive and midfield lines where you are hardest to press', 'Playing a very direct long ball', 'Only operating in the final third'],
      exp: 'The space between lines is the most dangerous in football — Eriksen, Silva, De Bruyne specialise in receiving there and turning to face goal.' },
  ],

  // ── d1: Defender: Reading the Game ───────────────────────
  d1: [
    { q: 'When the other team has the ball, what is a defender\'s first job?',
      difficulty: 1, a: 2,
      opts: ['Score a goal', 'Argue with the referee', 'Get between the ball and their own goal', 'Run forward to the halfway line'],
      exp: 'Goal-side positioning is the defender\'s foundation — always between the attacker and goal.' },
    { q: 'What does "play the ball, not the man" mean for a defender?',
      difficulty: 2, a: 3,
      opts: ['Always head the ball', 'Never tackle', 'Only make sliding tackles', 'Time your tackle to win the ball cleanly rather than fouling the player'],
      exp: 'Reckless tackles win you cards — patient, well-timed challenges win you the ball.' },
    { q: 'What is the "offside trap"?',
      difficulty: 2, a: 0,
      opts: ['Defenders stepping forward together at the moment the pass is played to catch attackers offside', 'A formation used only in training', 'Passing backwards deliberately', 'Goalkeeper stepping out to catch long balls'],
      exp: 'The offside trap requires perfect coordination — one defender stepping back at the wrong moment springs the trap on the defending team.' },
    { q: 'Why is aerial ability important for centre-backs beyond just winning headers?',
      difficulty: 3, a: 1,
      opts: ['It earns them sponsorship deals', 'Winning aerial duels clears danger and gives defenders psychological dominance over physically powerful strikers', 'Headers count double in modern football', 'Aerial ability only matters for set pieces'],
      exp: 'Van Dijk, Maguire, Koulibaly — aerial dominance gives centre-backs a threat from corners too. It\'s a dual weapon.' },
    { q: 'What is the purpose of a "zonal defensive block"?',
      difficulty: 4, a: 2,
      opts: ['Every defender marks one attacker man-to-man', 'Defenders stay wide at all times', 'Defenders protect specific zones of the pitch in a compact shape rather than chasing individuals', 'A formation that leaves no space behind the defence'],
      exp: 'Zonal blocks are harder to manipulate with clever runs — attackers can\'t drag defenders out of shape when each player owns a zone rather than a person.' },
  ],

  // ── g1: Goalkeeper: Saves & Organisation ─────────────────
  g1: [
    { q: 'Where should a goalkeeper stand when the ball is in the middle of the pitch?',
      difficulty: 1, a: 1,
      opts: ['On the goal line always', 'Off the line, in a position to reach both corners', 'Near the penalty spot', 'Against the post'],
      exp: 'A goalkeeper who stays on the line is easy to chip — positioning off the line narrows the angles attackers can shoot into.' },
    { q: 'What is "set position" for a goalkeeper before a shot?',
      difficulty: 1, a: 3,
      opts: ['Lying on the ground', 'Jumping up', 'Standing on one leg', 'Feet shoulder-width apart, slight crouch, weight forward and ready to dive'],
      exp: 'The set position is the ready state — from here a keeper can push off left or right equally fast.' },
    { q: 'Why do goalkeepers shout "keeper" when claiming a cross?',
      difficulty: 2, a: 0,
      opts: ['To tell defenders to move away so the keeper can catch without collision', 'To celebrate', 'To confuse the attacker', 'The referee requires it'],
      exp: 'Calling clearly asserts authority and prevents defenders accidentally blocking the keeper\'s run to the ball.' },
    { q: 'What is "angle play" for a goalkeeper?',
      difficulty: 2, a: 2,
      opts: ['A type of kick used on goal kicks', 'Defending corners from wide angles', 'Coming off the line to reduce the amount of goal the attacker can see', 'Diving at an angle on every shot'],
      exp: 'The further a keeper comes off their line, the smaller the visible goal becomes for the shooter — but coming too far risks being lobbed.' },
    { q: 'Why is a goalkeeper\'s "decision to come or stay" on crosses so critical?',
      difficulty: 3, a: 3,
      opts: ['It determines team tactics for the whole match', 'Goalkeepers are penalised for indecision', 'Cross-claiming is worth bonus points in the league', 'An indecisive keeper leaves both the cross and the penalty area unguarded simultaneously'],
      exp: 'Half-hearted decision-making is the worst outcome — if you go, commit fully. If you stay, organise your defenders clearly.' },
  ],

  // ── r1: The Laws of Football ──────────────────────────────
  r1: [
    { q: 'How long is a normal football match?',
      difficulty: 1, a: 1,
      opts: ['60 minutes', '90 minutes', '80 minutes', '100 minutes'],
      exp: 'A match is 90 minutes — two halves of 45 minutes, with added time for stoppages.' },
    { q: 'What happens if the ball goes out over the side lines?',
      difficulty: 1, a: 2,
      opts: ['A free kick is awarded', 'A corner kick is given', 'The team whose player did NOT touch it last takes a throw-in', 'The goalkeeper takes a goal kick'],
      exp: 'A throw-in is awarded to whichever team did not touch the ball last as it crossed the touchline.' },
    { q: 'Can a goalkeeper pick up the ball with their hands anywhere on the pitch?',
      difficulty: 2, a: 3,
      opts: ['Yes, anywhere on the pitch', 'Only in the six-yard box', 'Only near the centre circle', 'No — only inside their own penalty area'],
      exp: 'Goalkeepers can only use their hands inside their own penalty area — outside, they are treated like any outfield player.' },
    { q: 'What is "simulation" in football?',
      difficulty: 2, a: 0,
      opts: ['Deliberately falling or exaggerating contact to deceive the referee into giving a foul or penalty', 'A training exercise using video', 'Playing a match without spectators', 'A computer-generated match'],
      exp: 'Simulation (diving) is punished with a yellow card — VAR has made it much harder to get away with.' },
    { q: 'Under what exact condition is a player in an offside position punished?',
      difficulty: 4, a: 1,
      opts: ['Simply being in the opponent\'s half when the ball is played', 'Being in an offside position AND becoming involved in active play at the moment the ball is played', 'Being closer to the goal line than any other player', 'Having any body part ahead of the last defender'],
      exp: 'Being offside is only punished if the player is involved in active play — interfering with an opponent, gaining advantage, or receiving the ball.' },
  ],

  // ── r2: Referee Signals & Decisions ──────────────────────
  r2: [
    { q: 'When the referee blows the whistle and points to the centre circle, what has happened?',
      difficulty: 1, a: 0,
      opts: ['A goal has been scored', 'The half has ended', 'A foul has been committed', 'A throw-in is awarded'],
      exp: 'Pointing to the centre circle signals a goal — play restarts from the kick-off.' },
    { q: 'What does a yellow card mean?',
      difficulty: 1, a: 2,
      opts: ['The player is sent off immediately', 'The team loses a goal', 'The player is officially warned — a second yellow means they are sent off', 'A penalty kick is given'],
      exp: 'One yellow = a warning. Two yellows in the same match = automatic red card and the player must leave.' },
    { q: 'What does the referee signal by raising their arm straight up?',
      difficulty: 2, a: 3,
      opts: ['Penalty kick', 'Offside', 'Goal kick', 'Indirect free kick — someone must touch it before a goal can be scored'],
      exp: 'One arm raised vertically signals an indirect free kick — the ball must touch another player before it can enter the goal.' },
    { q: 'What is the "advantage" signal from a referee?',
      difficulty: 2, a: 1,
      opts: ['Two arms pointing at the goal', 'Both arms swept forward, allowing play to continue after a foul because the fouled team still has possession', 'One hand pointing at the penalty spot', 'The linesman raising the flag'],
      exp: 'Advantage is the referee acknowledging a foul but letting play continue — the fouled team benefits more from keeping the ball.' },
    { q: 'What is the difference between a direct and indirect free kick?',
      difficulty: 3, a: 2,
      opts: ['Direct kicks are faster', 'Indirect kicks are always from inside the box', 'A direct free kick can score without touching another player; an indirect must touch someone first', 'Only indirect kicks can be driven low'],
      exp: 'Direct free kicks are awarded for serious fouls — handballs, dangerous play, etc. Indirect kicks (for technical offences like the goalkeeper holding too long) cannot score directly.' },
  ],

  // ── p1: Football IQ: Pro Concepts ─────────────────────────
  p1: [
    { q: 'What does "pressing triggers" mean at elite level?',
      difficulty: 2, a: 0,
      opts: ['Pre-agreed situations that tell the whole team to press at exactly the same moment', 'The referee blowing the whistle to restart', 'A substitution signal', 'The moment a player shoots'],
      exp: 'Liverpool under Klopp used specific trigger moments — a back pass to the goalkeeper triggers an immediate coordinated press.' },
    { q: 'What does PPDA stand for in football analytics?',
      difficulty: 3, a: 3,
      opts: ['Points Percentage Distribution Analysis', 'Position-based Passing Data Assessment', 'Player Performance During Attacks', 'Passes Per Defensive Action — measures pressing intensity'],
      exp: 'Lower PPDA means more pressing intensity — a PPDA of 7 means the team makes a defensive action every 7 passes the opponent makes.' },
    { q: 'What is "positional play" (juego de posicion)?',
      difficulty: 3, a: 1,
      opts: ['Playing only in your listed position', 'A philosophy where the team creates numerical and positional superiority through deliberate spacing and movement', 'A defensive system using a back three', 'Man-to-man marking at all times'],
      exp: 'Guardiola\'s system is built on positional play — creating 3v2 and 2v1 advantages through intelligent spacing rather than individual brilliance.' },
    { q: 'What does "pressing intensity" measured by PPDA reveal that possession percentage does not?',
      difficulty: 4, a: 2,
      opts: ['How many goals a team concedes', 'Which team is fitter', 'How aggressively a team hunts the ball when not in possession — not just how long they have it', 'The number of set pieces won'],
      exp: 'Possession stats don\'t tell you WHY a team has the ball — a team can have 70% possession because they are being passive and the opponent doesn\'t want it.' },
  ],

  // ── p2: World Football: History & Icons ───────────────────
  p2: [
    { q: 'Who is known as "The King" in Brazilian football?',
      difficulty: 1, a: 1,
      opts: ['Ronaldo', 'Pelé', 'Ronaldinho', 'Neymar'],
      exp: 'Pelé scored over 1,000 career goals, won three World Cups, and is widely regarded as one of the greatest of all time.' },
    { q: 'Which country invented the "Total Football" style of play?',
      difficulty: 2, a: 3,
      opts: ['Brazil', 'Italy', 'Germany', 'Netherlands'],
      exp: 'Total Football was developed at Ajax under Rinus Michels and displayed brilliantly by the Netherlands at the 1974 World Cup.' },
    { q: 'What made Diego Maradona\'s 1986 World Cup performance against England so famous?',
      difficulty: 2, a: 0,
      opts: ['He scored two goals in the same game — one with his hand (the "Hand of God") and one considered the greatest individual goal ever', 'He saved a penalty', 'He scored a hat-trick in the final', 'He played the whole tournament with an injury'],
      exp: 'Maradona\'s two goals — first the illegal handball, then a 60-metre dribble past five players — are the two most famous goals in World Cup history.' },
    { q: 'What tactical shift did Arrigo Sacchi\'s AC Milan introduce in the 1980s?',
      difficulty: 4, a: 2,
      opts: ['The offside trap was his invention', 'He introduced the 4-4-2 to Italian football for the first time', 'A coordinated high press with a flat back four that revolutionised defensive football in Europe', 'He was the first to use wingers in Serie A'],
      exp: 'Sacchi\'s Milan (1988-90) used a coordinated pressing system that changed European football — they rarely conceded and won back-to-back European Cups without a single world-class individual.' },
  ],

  // ── f6: Heading Technique ──────────────────────────────────
  f6: [
    { q: 'Which part of your head should you use to head the ball?',
      difficulty: 1, a: 2,
      opts: ['The top of your head', 'The back of your head', 'The forehead — the flat, strong part at the front', 'The side of your head near your ear'],
      exp: 'The forehead is the flattest, strongest surface — heading with the top or side of the head gives no control or power.' },
    { q: 'What should your eyes do when you head the ball?',
      difficulty: 1, a: 1,
      opts: ['Close completely before contact', 'Stay open and watch the ball onto your forehead', 'Look at the ground', 'Look at the goalkeeper'],
      exp: 'Eyes open lets you judge the ball\'s pace and direction — closing causes late contact and misdirected headers.' },
    { q: 'How do you generate power in a header?',
      difficulty: 2, a: 3,
      opts: ['Moving your head very fast just before contact', 'Jumping as high as possible and letting the ball hit you', 'Closing your eyes and tensing your neck', 'Using your neck muscles to drive through the ball, not just letting it bounce off'],
      exp: 'Power comes from the neck and upper back driving through — passive headers are easy for goalkeepers. Attack the ball.' },
    { q: 'What is a "flick-on" header?',
      difficulty: 2, a: 0,
      opts: ['A glancing header that redirects the ball\'s direction, often for a teammate running behind', 'A header that goes over the crossbar', 'A defensive clearance', 'A header directly at the goalkeeper'],
      exp: 'Flick-ons are used at near post corners and long balls — the attacker redirects the ball\'s path to a teammate arriving late.' },
    { q: 'Why is heading increasingly limited in youth football training?',
      difficulty: 3, a: 2,
      opts: ['Children are not strong enough to reach headers', 'Youth football uses softer balls that cannot be headed', 'Research links repeated heading to long-term brain health risks in developing young players', 'Headers don\'t count as goals in youth leagues'],
      exp: 'The FA, SFA, and other governing bodies now restrict heading in training for under-12s based on growing evidence of cumulative impact on young brains.' },
  ],

  // ── f7: Crossing & Final Ball Delivery ────────────────────
  f7: [
    { q: 'Where do you usually aim a cross from the right side?',
      difficulty: 1, a: 3,
      opts: ['Straight at the goalkeeper', 'Over the crossbar', 'Down the right touchline', 'Into the space between the goalkeeper and defenders where strikers can attack'],
      exp: 'Crosses into the danger zone — between the six-yard box and penalty spot — are hardest for goalkeepers and defenders to deal with together.' },
    { q: 'What makes a "low driven cross" dangerous?',
      difficulty: 2, a: 1,
      opts: ['It always scores directly', 'It travels fast across the six-yard box where even a slight touch diverts it into the goal', 'Goalkeepers cannot move laterally', 'It avoids the offside law'],
      exp: 'A fast, low ball across the face of goal just needs a touch — defenders and goalkeepers both risk own goals trying to cut it out.' },
    { q: 'What is a "cutback" cross?',
      difficulty: 2, a: 2,
      opts: ['A backward pass to the full-back', 'A cross that swings away from goal', 'Pulling the ball back from the byline toward the penalty spot for a runner arriving late', 'A short corner routine'],
      exp: 'Cutbacks from the byline put the ball in front of goal with the defence facing the wrong way — very high xG.' },
    { q: 'Why does crossing from the byline create problems for defenders?',
      difficulty: 3, a: 0,
      opts: ['Defenders must face their own goal to track the ball and track the attacker simultaneously — almost impossible to do both', 'The referee always awards corners after byline crosses', 'Goalkeepers cannot touch crosses from the byline', 'Defenders are not allowed in the six-yard box during crosses'],
      exp: 'A byline cross forces defenders to decide — track the runner or the ball. They cannot do both simultaneously.' },
    { q: 'What does "overhitting" a cross mean tactically?',
      difficulty: 3, a: 3,
      opts: ['Crossing too many times in a match', 'Crossing from the wrong position', 'Not hitting the cross hard enough', 'Playing the ball beyond all your attacking runners and directly to the goalkeeper or out for a goal kick'],
      exp: 'Overhit crosses are wasted possession — the delivery must thread through the small space where attackers arrive but the keeper cannot. Accuracy beats power.' },
  ],

  // ── f8: Body Shape & Open Posture ─────────────────────────
  f8: [
    { q: 'What does "open body shape" mean when you receive the ball?',
      difficulty: 1, a: 2,
      opts: ['Standing with your back to the play', 'Facing the goal you are attacking', 'Turning your body side-on so you can see as much of the pitch as possible', 'Keeping both feet together'],
      exp: 'Open body shape means you can see teammates in multiple directions — you have choices before you touch the ball.' },
    { q: 'Why do coaches say "show your number" to a player receiving a pass?',
      difficulty: 2, a: 1,
      opts: ['To help the cameraman find them', 'To tell a teammate your back is turned so they should pass — you are showing you are ready', 'A signal that you want a long ball', 'To warn the referee you are in position'],
      exp: '"Show your number" means turn your back to the passer — telling them you want the ball into feet and will hold it up.' },
    { q: 'What is the advantage of "half-turn" body orientation over being fully square?',
      difficulty: 2, a: 3,
      opts: ['It makes you look wider for a free kick wall', 'The referee cannot give you offside', 'You can run faster', 'You can see both forward and backward options before the ball arrives — reducing decision time'],
      exp: 'Half-turn players process the game picture before touching the ball — Pirlo, Xavi, and Iniesta were masters of orientation before receiving.' },
    { q: 'What does poor body shape under pressure typically lead to?',
      difficulty: 3, a: 0,
      opts: ['Losing possession — you can only play backwards and defenders can read your only option', 'Earning a free kick', 'A tactical advantage for your team', 'A penalty being awarded'],
      exp: 'Square body shape under pressure telegraphs the backward pass — good defenders read it immediately and intercept.' },
  ],

  // ── f9: Weak Foot Development ─────────────────────────────
  f9: [
    { q: 'Why do players practice with their weaker foot?',
      difficulty: 1, a: 3,
      opts: ['Because the rules require it', 'To make the game harder for fun', 'Coaches prefer players who use both feet equally', 'To become harder to defend against and to have more passing options'],
      exp: 'A player with two good feet is unpredictable — defenders cannot position themselves to block just the strong side.' },
    { q: 'What does it mean when a player is described as "one-footed"?',
      difficulty: 1, a: 1,
      opts: ['They have an injury to one foot', 'They almost always use their stronger foot and defenders can predict everything they do', 'They are particularly fast', 'They prefer to dribble over passing'],
      exp: 'One-footed players are predictable — defenders shepherd them onto their weak side knowing they are limited.' },
    { q: 'At what age do most elite coaches say weak foot training is most effective?',
      difficulty: 2, a: 2,
      opts: ['After 18 — when the brain is fully developed', 'After 14 — in the teenage years', 'Under 12 — when the brain is most adaptable and movement patterns form most easily', 'After professional signing'],
      exp: 'The earlier the better — young brains wire movement patterns rapidly. Waiting until 16 makes it much harder to override the dominant foot habit.' },
    { q: 'What specific exercise helps develop confidence on the weak foot fastest?',
      difficulty: 2, a: 0,
      opts: ['Passing at a wall with only the weak foot, starting from close range and moving further as accuracy improves', 'Long-distance running with the weak foot', 'Heading only', 'Shooting with power from distance'],
      exp: 'Close-range wall passes let the brain receive immediate feedback — miss slightly, see the result, adjust. Volume and instant feedback drive the fastest improvement.' },
    { q: 'Which elite player is most famous for having an almost ambidextrous ability with both feet?',
      difficulty: 4, a: 3,
      opts: ['Cristiano Ronaldo', 'Kylian Mbappe', 'Harry Kane', 'Arjen Robben — known for the inside left foot cut, but Luka Modric and Cesc Fabregas are genuine two-footed examples'],
      exp: 'True ambidexterity is rare — Modric, Fabregas, and prime Ribery could produce elite quality with either foot. Robben was actually very one-footed — his cut inside became predictable at the highest level.' },
  ],

  // ── ta4: Attacking Patterns of Play ───────────────────────
  ta4: [
    { q: 'What does "playing through the thirds" mean?',
      difficulty: 1, a: 2,
      opts: ['Playing in three different positions', 'Passing to every player before shooting', 'Building an attack by moving the ball through the defensive, middle, and final third in an organised way', 'A three-player attack pattern'],
      exp: 'Building through thirds means not rushing — each phase has a purpose before the team enters the final attacking zone.' },
    { q: 'What is an "overlap" in an attacking pattern?',
      difficulty: 2, a: 3,
      opts: ['Two players colliding', 'A goalkeeper coming forward', 'A winger moving inside', 'A full-back or midfielder runs outside and beyond the winger to create a 2v1'],
      exp: 'The overlap creates an overload — the winger holds the ball, the overlapping runner commits the defender, freeing one of the two for a clear opportunity.' },
    { q: 'What is an "underlap" and how does it differ from an overlap?',
      difficulty: 3, a: 1,
      opts: ['The same as an overlap but slower', 'A run between the winger and the full-back, inside the defender, rather than around the outside', 'When the striker drops deep', 'A failed overlap attempt'],
      exp: 'Underlaps appeared as opposition scouts started anticipating overlaps — the full-back cuts inside instead, catching the defender who has shifted to cover the outside run.' },
    { q: 'What tactical problem does "overloading one flank" create for the opposition?',
      difficulty: 3, a: 0,
      opts: ['They must shift multiple players to cover one side — leaving the opposite side exposed for a quick switch of play', 'They get more corners', 'Their goalkeeper cannot cover the near post', 'Offside traps fail on the opposite flank'],
      exp: 'Flank overloads are only valuable if the team can quickly switch to exploit the exposed side — without the switch, the overload just crowds the space.' },
    { q: 'What does Pep Guardiola\'s concept of "positional superiority" mean in practice?',
      difficulty: 4, a: 2,
      opts: ['Having more players than the opponent on the pitch', 'Playing with a 4-3-3 at all times', 'Occupying positions on the pitch that create 2v1 advantages in multiple areas simultaneously rather than just one area', 'Keeping the ball for longer than 70% of the match'],
      exp: 'Positional superiority is about creating multiple potential 2v1s — the opponent must choose which one to cover, always leaving at least one unsolved.' },
  ],

  // ── ta5: Defensive Organisation ───────────────────────────
  ta5: [
    { q: 'What does "compact" mean for a defending team?',
      difficulty: 1, a: 1,
      opts: ['Running fast', 'Staying close together to leave no space between players for the opponent to pass through', 'Standing very still', 'Only having four defenders'],
      exp: 'A compact shape denies passing lanes — if the gaps between players are small, there is nowhere to play between them.' },
    { q: 'What is a "mid-block" defensive shape?',
      difficulty: 2, a: 3,
      opts: ['A wall at free kicks', 'A goalkeeper blocking the middle of the goal', 'Defending only in your own half', 'A defensive structure where the team defends in the middle third — neither pressing high nor sitting very deep'],
      exp: 'A mid-block (like Atletico Madrid in recent years) compresses space in the middle of the pitch and forces opponents wide before pressure increases near the box.' },
    { q: 'What is "shape" in defensive terms and why does it matter?',
      difficulty: 2, a: 0,
      opts: ['The positions and distances between players that create a coordinated, hard-to-break structure', 'The fitness level of the defending team', 'The number of shots conceded', 'How long the team has played together'],
      exp: 'Shape means gaps between players are managed collectively — when one player steps out, others fill in. Without shape, individuals are isolated.' },
    { q: 'What is the danger of "dropping too deep" as a defending team?',
      difficulty: 3, a: 2,
      opts: ['You cannot earn set pieces', 'The referee may award a penalty', 'You cede so much territory that opponents can attack freely from distance and pin you back permanently', 'Defenders get more tired when deep'],
      exp: 'A very deep block gives up midfield — the opponent controls the game and takes pot shots from range. The block must be compact, not endlessly retreating.' },
    { q: 'How does "defensive transition" differ from organised defending?',
      difficulty: 4, a: 3,
      opts: ['Defensive transition uses more players', 'It only applies to set pieces', 'Organised defending only happens in your own third', 'Defensive transition is the chaotic 3-5 seconds after losing the ball — before the organised block is re-established'],
      exp: 'Transition moments are when goals are conceded — Klopp\'s gegenpressing specifically targets this window, winning the ball before the opponent can organise their own attack.' },
  ],

  // ── ta6: Width, Depth & Space Creation ────────────────────
  ta6: [
    { q: 'Why do teams try to "play wide"?',
      difficulty: 1, a: 2,
      opts: ['Because wingers always score more goals', 'The referee can see the game better', 'Stretching the opposition defence makes gaps appear in the centre', 'The ball goes out of play less often when wide'],
      exp: 'Width forces defenders to spread — creating bigger gaps between players for midfielders to exploit centrally.' },
    { q: 'What is "depth" in an attacking team\'s structure?',
      difficulty: 2, a: 1,
      opts: ['How many defenders the opponent has', 'Players positioned at different distances from the ball — some short, some long — so the defence cannot press everyone at once', 'The distance between the goalkeeper and defence', 'How fast the forwards run'],
      exp: 'Depth prevents the opponent from pressing everyone simultaneously — a player in behind holds the defence deep while a player short gives a safe option.' },
    { q: 'What does it mean to "stretch" an opposition defence vertically?',
      difficulty: 2, a: 3,
      opts: ['Playing very long direct balls only', 'Sprinting as fast as possible in every direction', 'Heading every cross', 'Having a striker make deep runs to hold defenders back while midfielders push up into the gaps created'],
      exp: 'Vertical stretch means defenders cannot simultaneously cover the gap behind them and in front — the striker\'s run keeps them pinned back.' },
    { q: 'How do "half-spaces" create attacking opportunities?',
      difficulty: 4, a: 0,
      opts: ['The zones between the winger and centre-forward — wide enough for the defender to leave, narrow enough to threaten goal directly', 'The space at either corner of the penalty area', 'Only relevant in 4-3-3 systems', 'The area directly in front of the goalkeeper'],
      exp: 'Half-spaces (inside channels) are the most dangerous zones in football — a player there can shoot, cross, or pass. Salah, Mane, Son, Robben all weaponised the left/right half-spaces.' },
  ],

  // ── ta7: Playing Out From the Back ────────────────────────
  ta7: [
    { q: 'Why do teams pass backwards to start their attacks?',
      difficulty: 1, a: 3,
      opts: ['To waste time', 'Because forwards are tired', 'To confuse the referee', 'To move the ball to where there is more space and then build an attack from there'],
      exp: 'Building from the back creates numerical advantages — defenders have space the opposition\'s press struggles to cover.' },
    { q: 'What is the goalkeeper\'s role when their team plays out from the back?',
      difficulty: 2, a: 1,
      opts: ['To kick long always', 'To act as an extra outfield player — receiving passes, distributing quickly, and moving the ball into space', 'To stay on the goal line', 'To only use their hands'],
      exp: 'Alisson, Ederson, and Ter Stegen have transformed the modern goalkeeper role — accurate footpassing from the keeper creates 11v10 situations.' },
    { q: 'What risk does playing out from the back carry?',
      difficulty: 2, a: 2,
      opts: ['More corners are conceded', 'The goalkeeper gets tired', 'A mistake near your own goal can gift the opponent an easy chance in a very dangerous position', 'Defenders score own goals more often'],
      exp: 'Losing the ball in your own box trying to play out is high-risk — teams that press high specifically target this error.' },
    { q: 'How can a team "break the press" when playing out from the back?',
      difficulty: 3, a: 0,
      opts: ['Using a long ball over the press to a striker holding the defensive line high, or playing through the press quickly with a third-man combination', 'Running with the ball through the pressing players', 'Earning a free kick intentionally', 'Switching to a long-ball formation'],
      exp: 'Two options: go over (long ball to striker who holds up) or through (3rd man combination that finds the free player the press cannot cover). The key is reading which option is available.' },
  ],

  // ── ta8: Counter-Attacking Football ───────────────────────
  ta8: [
    { q: 'What is a counter-attack?',
      difficulty: 1, a: 2,
      opts: ['Attacking with all 11 players', 'A special type of corner kick', 'Winning the ball and attacking quickly before the opponent can get organised', 'Scoring from a penalty'],
      exp: 'Counter-attacks work because the opposition is disorganised — they attacked and left space behind them.' },
    { q: 'What kind of team usually uses counter-attacking as their main style?',
      difficulty: 2, a: 1,
      opts: ['Teams with the most possession', 'Teams who are happy to defend and wait — using their speed and directness to punish opponents who push forward', 'Teams who press very high', 'Teams with the most expensive players'],
      exp: 'Counter-attacking suits teams with fast forwards and a low defensive block — Jose Mourinho\'s Chelsea and Real Madrid were masters of this.' },
    { q: 'What is "transition speed" and why does it matter in counter-attacks?',
      difficulty: 3, a: 3,
      opts: ['How fast players sprint in a straight line', 'How quickly the manager makes substitutions', 'The speed of the long ball', 'How quickly a team shifts from defending to attacking the moment they win possession'],
      exp: 'Transition speed is cognitive as much as physical — recognising the moment to go and immediately sprinting into channels before the opponent reorganises. Liverpool 2020, Leicester 2016.' },
    { q: 'What tactical setup best enables devastating counter-attacks?',
      difficulty: 4, a: 0,
      opts: ['A compact defensive block sitting mid-to-low, with 2-3 technically excellent, rapid forwards positioned to receive long or diagonal balls into wide channels', 'A high press with 9 players in the opposition half', 'Three holding midfielders protecting a deep block', 'Wide 4-4-2 with no striker'],
      exp: 'Atletico, Leicester\'s 2015-16 title team, and Mourinho\'s Chelsea all used this blueprint — park the bus, release the foxes on the break.' },
  ],

  // ── ta9: High Line vs Deep Block ──────────────────────────
  ta9: [
    { q: 'What is a "high defensive line"?',
      difficulty: 2, a: 1,
      opts: ['Defenders very near their own goal', 'Defenders positioned far up the pitch to compress space and catch attackers offside', 'Defenders who are very tall', 'A formation with four forwards'],
      exp: 'A high line squeezes space — the gap between the defence and midfield shrinks, making it almost impossible for the opponent to play between them.' },
    { q: 'What is the biggest risk of playing a high defensive line?',
      difficulty: 2, a: 3,
      opts: ['The goalkeeper gets more saves', 'Defenders get booked more often', 'The referee makes more offside decisions', 'A fast attacker can run in behind with a through ball and be clean through on goal'],
      exp: 'Mane, Salah, and Mbappe exploit high lines with pace — one through ball over the top and the chase is won before the defence can recover.' },
    { q: 'What is a "deep block" and when do teams use it?',
      difficulty: 2, a: 0,
      opts: ['Defending with most players behind the ball near their own goal, typically when protecting a lead or facing a stronger team', 'Pressing very high with many forwards', 'A goalkeeper rushing out to claim every long ball', 'Five attackers all in the opposition half'],
      exp: 'A deep block trades territory for solidity — hard to break down but you concede the ball and the initiative.' },
    { q: 'How does the offside trap work in a high defensive line?',
      difficulty: 3, a: 2,
      opts: ['Players deliberately foul attackers near the touchline', 'The goalkeeper steps forward as attackers approach', 'Defenders step forward simultaneously at the moment the attacker\'s team plays the ball, leaving attackers in an offside position', 'The linesman calls all forward runs offside'],
      exp: 'Timing is critical — step too early and the attacker is onside, too late and they\'re through. The entire defensive line must move as one.' },
    { q: 'Why did some analysts argue that VAR has made playing a high line more risky?',
      difficulty: 4, a: 3,
      opts: ['VAR always awards the attacker the benefit of the doubt', 'VAR technology is slower than the game', 'Defenders prefer not to be filmed closely', 'VAR\'s precise frame-by-frame analysis catches millimetre-level offside positions that assistants miss — but also catches shoulder-offside positions that are almost impossible to defend against'],
      exp: 'Pre-VAR, assistants missed tight calls by eye — now every line is measured precisely. Teams with pacy strikers exploit legal through balls that would previously have been flagged by eye.' },
  ],

  // ── ta10: Man Marking vs Zonal Marking ────────────────────
  ta10: [
    { q: 'What does "man marking" mean?',
      difficulty: 1, a: 2,
      opts: ['Drawing on the pitch', 'Shouting a player\'s name', 'One defender is responsible for following and covering one specific opponent wherever they move', 'Marking the penalty spot before a free kick'],
      exp: 'Man marking gives each defender clear personal responsibility — your opponent is YOUR problem wherever they go.' },
    { q: 'What does "zonal marking" mean?',
      difficulty: 1, a: 1,
      opts: ['Defending in a zone behind the opponent\'s goal', 'Each defender is responsible for covering an area of the pitch rather than tracking a specific player', 'Covering only the penalty area', 'Marking only when a corner is taken'],
      exp: 'Zonal marking means you defend your space — if an attacker enters your zone, they become your responsibility.' },
    { q: 'What is the main weakness of man marking at set pieces?',
      difficulty: 2, a: 3,
      opts: ['Defenders get tired running', 'The referee may penalise it', 'It requires very fast players', 'Clever attacking runs can drag defenders out of key positions, creating space for other attackers'],
      exp: 'Smart set-piece designers use "decoy runs" — one attacker leads their marker away, creating a pocket of space for the real target.' },
    { q: 'Which famous team made "man-to-man pressing" a tactical philosophy rather than just a set piece system?',
      difficulty: 4, a: 0,
      opts: ['RB Leipzig under Ralph Hasenhuttl and Red Bull\'s academy system — man-marking across the whole pitch, not just set pieces', 'Manchester United under Sir Alex Ferguson', 'Barcelona under Johan Cruyff', 'Italy\'s national team at the 1982 World Cup'],
      exp: 'RB Leipzig\'s man-oriented pressing system assigns each outfield player an opponent to press anywhere on the pitch — total intensity, very high physical demands.' },
  ],

  // ── r3: Offside in Depth ───────────────────────────────────
  r3: [
    { q: 'Can you be offside in your own half of the pitch?',
      difficulty: 1, a: 1,
      opts: ['Yes, if you are near the opponent\'s goal', 'No — you must be in the opponent\'s half for offside to apply', 'Only in extra time', 'Only in cup competitions'],
      exp: 'Offside cannot be given in your own half — there must be a chance of gaining an advantage from being ahead of the last defender.' },
    { q: 'Which body parts count for the offside measurement?',
      difficulty: 2, a: 2,
      opts: ['Only the feet', 'Only the head', 'Any body part that can legally score a goal — feet, legs, torso, head (but not the arm)', 'The whole body including arms'],
      exp: 'Since 2019, VAR measures the last "goalscoring" body part ahead of the second-last defender — which is why shoulder-offside decisions look so tight.' },
    { q: 'What does "passive offside" mean and how is it handled?',
      difficulty: 3, a: 3,
      opts: ['Offside that results in a free kick only', 'When the goalkeeper calls offside', 'A player in an offside position who deliberately avoids the ball', 'A player in an offside position who does not interfere with play — no offside is given'],
      exp: 'Being in an offside position is legal — only involvement in active play (receiving, touching, or blocking) triggers the offside decision.' },
    { q: 'Under what specific VAR protocol is offside given even when the assistant does not flag?',
      difficulty: 4, a: 1,
      opts: ['VAR overrules every tight decision automatically', 'If the assistant delays the flag to allow advantage and the team scores, VAR reviews the original offside position at the moment the ball was played', 'VAR only reviews red card offences', 'VAR cannot overrule the assistant referee on offside'],
      exp: 'Assistants are now instructed to delay flagging to allow play — if a goal is scored, VAR reviews the entire sequence and can award the offside from the original pass.' },
  ],

  // ── r4: Fouls, Cards & Misconduct ─────────────────────────
  r4: [
    { q: 'What type of foul results in a direct free kick?',
      difficulty: 1, a: 0,
      opts: ['Kicking, tripping, pushing, or handling the ball', 'Walking off the pitch without permission', 'Talking to the referee during play', 'Standing in an offside position'],
      exp: 'Physical fouls — kicking, tripping, pushing, jumping at a player — result in direct free kicks where you can shoot directly at goal.' },
    { q: 'What happens if a goalkeeper handles a deliberate back-pass from a teammate\'s foot?',
      difficulty: 2, a: 3,
      opts: ['A penalty kick is awarded', 'A red card is given', 'Play is allowed to continue', 'An indirect free kick is awarded to the opposing team from where the goalkeeper handled it'],
      exp: 'Deliberate back-pass handling earns an indirect free kick — the kick is taken from where the goalkeeper picked the ball up.' },
    { q: 'What is a "professional foul" and what card does it typically result in?',
      difficulty: 2, a: 2,
      opts: ['A foul that earns prize money', 'A yellow card for time-wasting', 'Deliberately fouling a player in a clear goal-scoring position — a red card (DOGSO)', 'A foul that earns a direct free kick only'],
      exp: 'A professional foul denies an obvious goal-scoring opportunity — DOGSO earns a straight red card regardless of whether the foul was violent.' },
    { q: 'What is the difference between "dangerous play" and a foul requiring a free kick?',
      difficulty: 3, a: 1,
      opts: ['There is no difference — both result in direct free kicks', 'Dangerous play (like a high foot with no contact) earns an indirect free kick; a foul involving contact earns a direct free kick', 'Dangerous play always results in a red card', 'Dangerous play is only punished if contact is made'],
      exp: 'A high boot that endangers but doesn\'t contact anyone is dangerous play — indirect free kick. Physical contact that endangers is a foul — direct free kick.' },
  ],

  // ── an1: Reading Stats & Football Data ────────────────────
  an1: [
    { q: 'What does "shots on target" tell you about a team?',
      difficulty: 1, a: 2,
      opts: ['How many times they touched the ball', 'How fast their players run', 'How many of their shots were aimed at the goal and forced a save or went in', 'How many goals they conceded'],
      exp: 'Shots on target measures attacking accuracy — a team creating many on-target shots is likely to score even if the result doesn\'t show it yet.' },
    { q: 'What does a high "pass completion %" tell you — and what doesn\'t it tell you?',
      difficulty: 2, a: 3,
      opts: ['It tells you the team always wins', 'It tells you the team is pressing effectively', 'It tells you nothing useful', 'It tells you passes are accurate but doesn\'t reveal whether those passes were risky or ambitious'],
      exp: 'A team can have 98% pass completion by playing only backwards and sideways — completion rate must always be read alongside other context.' },
    { q: 'What does "progressive passes" measure that basic pass completion doesn\'t?',
      difficulty: 3, a: 1,
      opts: ['Total passes only', 'Passes that move the ball significantly toward the opponent\'s goal — actual forward progress rather than safe circulation', 'Header accuracy', 'Number of long balls'],
      exp: 'Progressive passes capture ambition — a team can have high pass completion but low progressive passes if they are just cycling possession without risk.' },
    { q: 'What is "expected points" (xPts) and how does it challenge traditional league table reading?',
      difficulty: 4, a: 0,
      opts: ['The points a team would expect based on the quality of chances they created and conceded — often differing from actual points due to goalkeeper performance, finishing, and luck', 'Points multiplied by the difficulty of fixtures', 'Bonus points for winning by more than 3 goals', 'Points adjusted for injury time conceded'],
      exp: 'xPts reveals teams who are over or under-performing their chance quality — Brentford consistently outperform their xPts through elite set pieces and goalkeeper saves, suggesting sustainable quality.' },
  ],

  // ── man1: Legendary Football Managers ─────────────────────
  man1: [
    { q: 'Which manager won the most Premier League titles?',
      difficulty: 1, a: 2,
      opts: ['Jose Mourinho', 'Arsene Wenger', 'Sir Alex Ferguson — 13 Premier League titles with Manchester United', 'Jurgen Klopp'],
      exp: 'Ferguson won 13 Premier League titles between 1992 and 2013 — a record that is unlikely to be broken in the modern era.' },
    { q: 'What was Jurgen Klopp famous for before Liverpool?',
      difficulty: 2, a: 1,
      opts: ['Winning the Champions League with Dortmund', 'Transforming Borussia Dortmund into Bundesliga champions with an electrifying high-energy pressing style', 'Managing the German national team', 'Winning the World Cup as a player'],
      exp: 'Klopp\'s BVB won the Bundesliga in 2010-11 and 2011-12 — his intense gegenpressing style took European football by surprise.' },
    { q: 'What tactical innovation is Pep Guardiola most associated with?',
      difficulty: 2, a: 3,
      opts: ['The 4-4-2 flat system', 'Playing without a goalkeeper in certain matches', 'Counter-attacking football with a low block', 'Positional play — manipulating space to create numerical advantages throughout the pitch'],
      exp: 'Guardiola learned positional play under Johan Cruyff at Barcelona, refined it as a player and coach, and imposed it on Bayern and Manchester City.' },
    { q: 'What made Carlo Ancelotti unusual among elite managers in terms of tactical approach?',
      difficulty: 4, a: 0,
      opts: ['He adapted to his players rather than imposing a rigid system — allowing individuals to express themselves within a flexible structure', 'He never spoke to players directly, only through assistants', 'He only ever used one formation throughout his career', 'He refused to use analytics in team selection'],
      exp: 'Ancelotti won trophies at AC Milan, Chelsea, Real Madrid, PSG, Bayern, and Everton using different systems each time — his skill is reading and managing elite individuals, not imposing a philosophy.' },
  ],

  // ── man2: Famous Tactical Systems ─────────────────────────
  man2: [
    { q: 'What formation did England\'s 1966 World Cup winning team famously use?',
      difficulty: 2, a: 1,
      opts: ['4-4-2', '4-4-2 without wingers (wingless wonders)', '3-5-2', '4-3-3'],
      exp: 'Alf Ramsey\'s "wingless wonders" used a 4-4-2 without traditional wingers — Alan Ball and Martin Peters provided width from midfield, an entirely new approach in 1966.' },
    { q: 'What is "catenaccio" and where did it originate?',
      difficulty: 2, a: 3,
      opts: ['A high-press system from Germany', 'A Brazilian attacking system', 'A Dutch positional play style', 'An Italian defensive system — the "door bolt" — focusing on rigid defensive structure, man-marking, and counter-attacks'],
      exp: 'Catenaccio used a libero (sweeper) behind man-markers to create an extra layer of defence — Internazionale under Helenio Herrera won the European Cup in 1964 and 1965 with it.' },
    { q: 'What did Arrigo Sacchi\'s AC Milan prove about the importance of organisation over individual quality?',
      difficulty: 3, a: 2,
      opts: ['He bought the world\'s most expensive players', 'He showed all-star squads win everything', 'He won back-to-back European Cups with a system so organised that no single player was irreplaceable — the team as a machine', 'He disproved that pressing works at European level'],
      exp: 'Sacchi famously said he never judged players on name — he would remove Maldini from his team if it improved the system. His Milan was the first genuinely "system-beats-stars" proof at European level.' },
    { q: 'What tactical concept did Marcelo Bielsa make famous that influenced an entire generation of coaches?',
      difficulty: 4, a: 1,
      opts: ['Catenaccio at elite level', 'Extreme man-oriented pressing with a 3-3-1-3 structure — every player pressing their designated opponent anywhere on the pitch, with positional rotations built into the system', 'The use of a sweeper goalkeeper', 'Playing with no designated striker'],
      exp: 'Guardiola, Klopp, Pochettino, and Sampaoli all cite Bielsa as their greatest influence. His obsessive pressing and positional rotation systems were decades ahead of mainstream football thinking.' },
  ],

  // ── str1: Striker: The Art of Movement ────────────────────
  str1: [
    { q: 'What is "checking your shoulder" as a striker before receiving?',
      difficulty: 2, a: 3,
      opts: ['Making sure your shirt number is visible', 'Looking for the referee', 'Checking you are onside', 'Quickly glancing behind you to see where defenders are positioned before the ball arrives'],
      exp: 'Shoulder checks give you information before the ball arrives — you already know if you have time to turn or need to hold up.' },
    { q: 'What does "movement in behind" create for an attacking team?',
      difficulty: 3, a: 0,
      opts: ['A run beyond the defence that either results in a goal-scoring chance OR pins defenders back, creating space for teammates in front of the ball', 'A way to earn corner kicks', 'An indirect free kick opportunity', 'A switch of play opportunity'],
      exp: 'The threat of a run in behind is almost as valuable as the run itself — defenders must track it, creating the space others exploit.' },
  ],

  // ── str2: Striker: Finishing Under Pressure ───────────────
  str2: [
    { q: 'What is a "one-on-one" and how should a striker approach it?',
      difficulty: 1, a: 2,
      opts: ['A penalty kick situation', 'A free kick near goal', 'Being clear through on goal with only the goalkeeper to beat — should be clinical, composed, and decisive', 'A shooting drill in training'],
      exp: 'One-on-ones should be converted — the most common mistake is rushing. Compose yourself, commit the goalkeeper, then decide where to shoot.' },
    { q: 'Why do elite strikers often "chip" the goalkeeper in a one-on-one?',
      difficulty: 3, a: 1,
      opts: ['It always works', 'The chip goes over a rushing goalkeeper who has committed their body low and cannot recover height in time', 'It earns more XP', 'Goalkeepers cannot move backward'],
      exp: 'Chipping works when the goalkeeper rushes out — their momentum takes them low and they cannot stop or reverse. Thibaut Courtois and Buffon were chipped regularly by elite strikers.' },
  ],

  // ── str3: Striker: Linking Play & Hold-Up ─────────────────
  str3: [
    { q: 'What does a striker do when they "lay the ball off" to a teammate?',
      difficulty: 1, a: 3,
      opts: ['Shoot immediately', 'Head the ball forward', 'Take a long run with the ball', 'Receive the ball, shield it from a defender, then pass first time to a supporting teammate'],
      exp: 'Lay-offs are a striker\'s most frequent action — turning defenders, slipping to a runner, or setting up a midfielder. Bobby Charlton called it "the third man." ' },
    { q: 'What makes Harry Kane elite as a link striker even when not scoring?',
      difficulty: 3, a: 2,
      opts: ['His sprint speed', 'His heading ability only', 'His ability to drop deep, hold up play, pass to create chances, and then arrive in the box — a complete forward', 'His set piece delivery'],
      exp: 'Kane averages more key passes per game than many midfielders — his combination of goalscoring and creation is what separates him from purely physical target men.' },
  ],

  // ── mid1: Midfielder: Controlling the Game ────────────────
  mid1: [
    { q: 'What does "dictating the tempo" mean for a midfielder?',
      difficulty: 2, a: 1,
      opts: ['Playing as fast as possible at all times', 'Controlling the speed of play — playing quickly when there is space, slowly when the team needs to regroup', 'Shouting instructions to everyone', 'Only passing backwards'],
      exp: 'Tempo control is one of the highest skills in football — knowing when to slow down is as important as knowing when to accelerate.' },
    { q: 'Why do elite midfielders rarely hold the ball for more than 2-3 seconds?',
      difficulty: 3, a: 3,
      opts: ['The referee stops play if they do', 'Holding the ball makes them tired', 'They are not allowed to dribble', 'Modern pressing makes any longer touch dangerous — the best midfielders have a pre-determined decision before the ball arrives'],
      exp: 'Xavi, Iniesta, and Modric rarely take more than two touches under pressure — the decision is made scanning before the ball arrives, not while it\'s at their feet.' },
  ],

  // ── mid2: Midfielder: Defensive Work & Pressing ───────────
  mid2: [
    { q: 'What does a defensive midfielder do when the opposition has the ball in midfield?',
      difficulty: 2, a: 0,
      opts: ['Drop between the centre-backs to block passing lanes and cover in case of a turnover', 'Attack immediately', 'Stay near the opposition goal', 'Stay wide near the touchline'],
      exp: 'The holding midfielder is the team\'s safety net — always positioned to block through-balls and support the back line.' },
    { q: 'Why is the defensive midfielder called "the destroyer" in some tactical languages?',
      difficulty: 3, a: 2,
      opts: ['They tackle players violently', 'They always play long direct balls', 'They win second balls, block passing lanes, and break up opposition attacks before they develop — without necessarily building themselves', 'They score the most goals of any midfielder'],
      exp: 'Makelele, Essien, Fernandinho, and Rodri are all destroyers — they do invisible work that only becomes visible when they are absent.' },
  ],

  // ── mid3: Midfielder: Box-to-Box & Athleticism ────────────
  mid3: [
    { q: 'What does "box to box" mean for a midfielder?',
      difficulty: 1, a: 3,
      opts: ['Playing only in the penalty areas', 'Kicking the ball from one end to the other', 'Running only in straight lines', 'Covering the entire length of the pitch — defending near their own box and attacking near the opponent\'s'],
      exp: 'Box-to-box midfielders like Gerrard, Lampard, and Pogba are engines — they contribute defensively AND offensively throughout the 90 minutes.' },
    { q: 'What is a "late run into the box" and why is it effective?',
      difficulty: 3, a: 1,
      opts: ['A run made in extra time', 'A midfielder arriving in the penalty area after attackers have drawn defenders — arriving unmarked because no one tracked them', 'A run that goes around the outside of the penalty area', 'Sprinting only when the match is nearly over'],
      exp: 'Lampard and Gerrard both scored 150+ Premier League goals this way — defenders concentrate on forwards and midfielders arrive completely free.' },
  ],

  // ── def1: Centre-Back: Reading, Blocking & Leading ────────
  def1: [
    { q: 'What does a centre-back mean when they shout "line" to teammates?',
      difficulty: 2, a: 2,
      opts: ['The goal line', 'A warning about the referee', 'They want all defenders to step up together to maintain the offside line or push up as a compact unit', 'The halfway line'],
      exp: '"Line" is the command to step up simultaneously — every defender must respond to keep the back line coordinated.' },
    { q: 'Why is "covering your partner" important for two centre-backs?',
      difficulty: 3, a: 0,
      opts: ['If one steps to press, the other drops to cover the space behind in case the press is beaten — they work as a unit not as individuals', 'So one can rest during the match', 'To make the pitch look better on cameras', 'To take turns defending so one is always fresh'],
      exp: 'Maldini and Baresi, Ferdinand and Vidic, Van Dijk and Matip — elite centre-back pairings have a shared understanding of when to press and when to cover.' },
  ],

  // ── def2: Defender: Ball Playing & Building from Back ─────
  def2: [
    { q: 'What is a "ball-playing centre-back"?',
      difficulty: 2, a: 1,
      opts: ['A defender who scores goals', 'A defender who can receive under pressure and distribute accurately to teammates rather than only clearing the ball', 'A defender who only uses long balls', 'A defender who joins attacks regularly'],
      exp: 'Pique, Laporte, Stones, Virgil van Dijk — all can pass out of pressure, making the team\'s back line an extra layer of build-up rather than just a starting point.' },
    { q: 'Why did Guardiola famously drop Joe Hart and play John Stones as a "ball-playing" goalkeeper alternative?',
      difficulty: 4, a: 3,
      opts: ['Hart had an injury', 'Stones was being punished for poor defending', 'The Premier League required it', 'Guardiola\'s positional system required a goalkeeper who could play short passes and act as an extra outfield player — Hart lacked the footwork required'],
      exp: 'Guardiola replaced Hart with Bravo, then Ederson — both capable of playing as outfield players under pressure. His system demands 11 footballers, not 10 outfielders plus a shot-stopper.' },
  ],

  // ── wig1: Winger: Beating the Full-Back ───────────────────
  wig1: [
    { q: 'What is the most important quality for a winger in a 1v1 against a full-back?',
      difficulty: 2, a: 2,
      opts: ['Height', 'Long hair to distract the defender', 'Pace combined with a good first touch to control the ball quickly and accelerate away', 'A strong left foot only'],
      exp: 'Pace alone is not enough — the touch that sets up the run must be into space at the right angle. Bad first touch gives defenders recovery time.' },
    { q: 'Why do "inverted wingers" cut inside rather than going to the byline?',
      difficulty: 3, a: 0,
      opts: ['Cutting inside puts them on their stronger foot and lets them shoot or play through the central areas where most goals are scored', 'Inverted wingers always score more goals from wide positions', 'The full-back blocks the byline deliberately', 'They are slower than traditional wingers'],
      exp: 'Robben always cut inside onto his left foot — Salah, Mane, and Son all invert. The byline cross is less dangerous than the shot or through-ball from a central position.' },
  ],

  // ── wig2: Winger: Delivery & Crossing ─────────────────────
  wig2: [
    { q: 'What is a "whipped cross"?',
      difficulty: 2, a: 3,
      opts: ['A very slow cross', 'A cross that bounces before entering the box', 'A cross driven along the floor', 'A cross struck with pace and swerve — harder for goalkeepers to claim and harder for defenders to clear'],
      exp: 'A whipped cross is fast and moving — goalkeepers cannot catch it easily and defenders risk deflecting it into their own goal.' },
    { q: 'Why is crossing less effective against a well-organised deep block than in open play?',
      difficulty: 3, a: 1,
      opts: ['Deep blocks have taller defenders', 'Deep block teams pack the penalty area with 8-9 players — creating far fewer gaps between defenders and making headers and first-time finishes much harder', 'Wide players run out of energy earlier', 'Referees award more fouls in the box against crossing teams'],
      exp: 'Against a bus-parked team, space inside the box is minimal — cutbacks and set pieces become more effective than aerial delivery.' },
  ],

  // ── gkp1: Goalkeeper: Advanced Technique & Psychology ─────
  gkp1: [
    { q: 'What is a "high catch" and when is it used?',
      difficulty: 2, a: 2,
      opts: ['A catch from a long shot', 'A one-handed save at full stretch', 'Catching the ball at its highest point, above the challenge of opponents, on crosses or corners', 'A training drill for goalkeepers only'],
      exp: 'High catches require timing and courage — the keeper must commit early, attack the ball at maximum height, and call loudly.' },
    { q: 'What is "distribution" for a modern goalkeeper and why has it become so important?',
      difficulty: 3, a: 0,
      opts: ['The goalkeeper\'s ability to pass, throw, and kick accurately to start attacks — now as important as shot-stopping because teams build from the back', 'How the goalkeeper distributes gloves before the match', 'The goalkeeper\'s physical size distribution', 'How goals are distributed across the season'],
      exp: 'Ederson, Alisson, and Ter Stegen are elite distributors — they are effectively extra midfielders who can pick passes 50-60 metres accurately. Goalkeepers who cannot contribute to possession are now limited in elite systems.' },
  ],

  // ── ss1: Elite Decision Making ────────────────────────────
  ss1: [
    { q: 'What does "cognitive processing speed" mean in elite football?',
      difficulty: 3, a: 1,
      opts: ['How fast a player physically runs', 'How quickly a player reads situations, identifies options, and executes decisions under pressure', 'Memory for tactical shapes only', 'Intelligence measured in academic tests'],
      exp: 'Elite decision-makers like Modric and De Bruyne process 3-4 options simultaneously before touching the ball — researchers call this "perceptual anticipation."' },
    { q: 'Research shows elite players make better decisions partly because of "action simulation". What is this?',
      difficulty: 4, a: 2,
      opts: ['Playing football video games as children', 'Watching opponent footage only', 'The brain mentally "playing out" potential actions before committing — running multiple simulations in milliseconds to select the highest-probability option', 'Only relevant to goalkeepers reading shots'],
      exp: 'Elite players literally run mental simulations faster and more accurately than amateurs — Xavi described always knowing where 10 players were before touching the ball.' },
  ],

  // ── ss2: Set Piece Mastery ─────────────────────────────────
  ss2: [
    { q: 'What percentage of goals at the 2022 World Cup came from set pieces?',
      difficulty: 3, a: 2,
      opts: ['About 15%', 'About 20%', 'Over 40%', '60%'],
      exp: 'Set pieces produced over 40% of World Cup 2022 goals — the highest-ever recorded figure, reflecting teams investing heavily in set piece coaching.' },
    { q: 'What innovation did Brentford introduce to English football that transformed their set piece success?',
      difficulty: 3, a: 1,
      opts: ['Playing all corners short', 'Hiring a dedicated set-piece analyst and using physics-based modelling to design routines exploiting specific defensive blind spots', 'Playing with no winger to concentrate more players at set pieces', 'Training every set piece routine in secret from the media'],
      exp: 'Brentford\'s set piece coach Jay Periard introduced mathematical movement patterns and "blocking screens" — their ideas have been copied across the Premier League and beyond.' },
    { q: 'What is a "second ball" in the context of set piece design?',
      difficulty: 4, a: 3,
      opts: ['Using two footballs in training', 'A second penalty kick awarded for the same foul', 'The second cross delivered after the first is blocked', 'A player specifically positioned outside the penalty area to control clearances and return the ball into the box for a second attack'],
      exp: 'Elite set piece design accounts for clearances — a player positioned 18-22 yards out is designated to collect headed clearances and instantly return them into the box.' },
  ],

  // ── ss3: The Football Business ────────────────────────────
  ss3: [
    { q: 'What is "Financial Fair Play" (FFP) in football?',
      difficulty: 3, a: 0,
      opts: ['UEFA rules limiting how much a club can lose or spend beyond their revenues — designed to prevent billionaire owners from buying success by absorbing unlimited losses', 'Rules about how players are paid equally', 'A system for sharing TV money equally', 'Regulations for ticket pricing'],
      exp: 'FFP was introduced in 2011 to stop clubs spending beyond their means with owner subsidies — though wealthy clubs have found many legal and disputed ways around it.' },
    { q: 'What did the European Super League proposal of 2021 attempt to do and why did it collapse?',
      difficulty: 3, a: 2,
      opts: ['Create a new cup competition replacing the Champions League', 'Replace national leagues with continental competition', 'Create a closed, permanent league of elite clubs that could not be relegated — collapsing within 48 hours due to massive fan protests across Europe and immediate withdrawal of clubs under pressure', 'Increase prize money for lower league clubs'],
      exp: 'All six English clubs withdrew within 48 hours after unprecedented supporter backlash, government threats, and player opposition. A rare moment of fan power directly defeating corporate football.' },
    { q: 'How do "image rights" payments work in player contracts and why are they controversial?',
      difficulty: 4, a: 3,
      opts: ['Players receive prize money for appearing in commercials only', 'Image rights are illegal in Premier League contracts', 'Clubs pay players extra for using their image in commercial activities — the amount is disclosed publicly', 'Clubs pay a portion of a player\'s wages through a separate company that owns the player\'s image — historically done partly to reduce income tax, as image rights companies are taxed differently from employment income'],
      exp: 'Image rights structures became controversial when HMRC investigated Premier League clubs — Ronaldo, Messi, and multiple English players have faced legal challenges over image rights arrangements in different countries.' },
  ],

  // ── ss4: Elite Sports Science ─────────────────────────────
  ss4: [
    { q: 'What does "GPS tracking" tell elite coaching staffs about their players?',
      difficulty: 3, a: 1,
      opts: ['Where players are off the pitch', 'Distance covered, sprint counts, acceleration loads, and high-intensity running — all compared against individual capacity to prevent fatigue-related injury', 'The exact position of each player for tactical review only', 'How players sleep the night before a match'],
      exp: 'GPS data allows clubs to manage "training load" — knowing exactly how much intensity a player has absorbed, reducing injury risk by 20-30% in clubs that use it well.' },
    { q: 'What is "sleep hygiene" in elite sport and which club famously invested in it?',
      difficulty: 3, a: 2,
      opts: ['Cleaning gym equipment before matches', 'Shower routines for recovery', 'Sleep optimisation — using controlled light, temperature, and timing to maximise sleep quality for recovery — Manchester City invested in sleep pods for their training complex', 'The practice of sleeping in specialist hotels before away matches'],
      exp: 'City and Liverpool both use specialist sleep consultants — research shows elite athletes need 9+ hours of sleep for full neuromuscular recovery, directly impacting reaction speed and decision-making.' },
    { q: 'What does "load management" mean for elite players and how does it explain some "rested" decisions?',
      difficulty: 4, a: 0,
      opts: ['Scientifically controlling total physical stress (training + matches + travel) to keep players in the optimal window — too little and they are underprepared, too much and injury risk spikes', 'Giving players rest whenever they request it', 'Rotating the squad to give young players experience only', 'Allowing senior players to decide their own training schedule'],
      exp: 'Sports scientists calculate weekly "training load units" — when a player\'s score approaches a dangerous threshold, the manager rests them even for important matches. Guardiola\'s decisions are frequently load-driven.' },
  ],

  // ── ss5: World Football Cultures ─────────────────────────
  ss5: [
    { q: 'What is "the street football tradition" and why is it considered important for player development?',
      difficulty: 3, a: 2,
      opts: ['Playing on astroturf instead of grass', 'A specific Brazilian coaching method', 'Unstructured informal football where players develop creativity, decision-making, and love for the game without adult interference — historically the source of most elite players', 'A style of play used in European street competitions'],
      exp: 'Messi, Ronaldo, Neymar, Zidane, Ronaldinho — all street kids. The absence of structured coaching allows pure problem-solving and creativity to develop organically.' },
    { q: 'What does "La Cantera" mean in Spanish football and why is it famous?',
      difficulty: 3, a: 1,
      opts: ['A famous Spanish stadium', 'Real Madrid\'s youth academy system — literally meaning "the quarry" — which has produced players like Raul, Casillas, Sanchis, and Carvajal', 'A training ground in Barcelona', 'A Spanish cup competition for youth players'],
      exp: 'La Cantera is one of football\'s most famous production lines — alongside La Masia (Barcelona) and Ajax\'s academy, it represents the gold standard of youth development.' },
    { q: 'How has African football culture influenced modern European playing styles?',
      difficulty: 4, a: 3,
      opts: ['Through mass importing of European coaches to African leagues', 'Africa has had no influence on European football styles', 'Through the development of European clubs\' African scouting networks only', 'Through the direct migration of players who brought rhythmic movement, exceptional athleticism, and street football creativity — players like Yaya Toure, Drogba, Mane, and Salah fundamentally changed Premier League football'],
      exp: 'African players brought physicality AND technical creativity — the one-two of Mane and Salah\'s movement patterns, Drogba\'s power-technique combination. Liverpool\'s identity under Klopp was partly shaped by African-heritage players.' },
  ],

  // ── ss6: The Mental Edge ──────────────────────────────────
  ss6: [
    { q: 'What is "pre-performance routine" and why does every elite player have one?',
      difficulty: 3, a: 0,
      opts: ['A consistent set of actions performed before competing that activates focus, controls arousal levels, and creates automatic readiness — reducing the impact of nerves', 'Eating the same meal before every match', 'Wearing lucky clothes or accessories', 'Listening to music during warm-up only'],
      exp: 'Rafa Nadal\'s court rituals, Ronaldo\'s tunnel routine, Buffon\'s pre-save crouch — all pre-performance routines that activate the right mental state. They are trainable habits, not superstitions.' },
    { q: 'What is "self-talk" as used by elite players and what does research say about it?',
      difficulty: 3, a: 2,
      opts: ['Talking out loud to teammates during a match', 'Shouting motivational phrases from the touchline', 'Internal language patterns — research consistently shows instructional self-talk ("watch the ball", "drive through") improves performance, while motivational self-talk ("I can do this") helps in strength and endurance tasks', 'Describing the game to yourself aloud while playing'],
      exp: 'Manchester United\'s sports psychologist Michael Caulfield introduced systematic self-talk training to Premier League clubs in the 2000s — it is now standard practice at elite academies.' },
    { q: 'What is "pressure inoculation training" in elite football preparation?',
      difficulty: 4, a: 1,
      opts: ['Physical altitude training camps', 'Deliberately creating high-pressure, high-consequence training scenarios — with added stressors like spectators, stakes, and public evaluation — so players learn to perform under pressure by having experienced it repeatedly in a safe context', 'Preparing players for press conferences and media scrutiny', 'Training with a heavier ball to build physical resilience'],
      exp: 'England\'s penalty routine before Euro 2020 included rehearsing in front of the full squad with simulated pressure — contrast with their previous approach of practicing in private. The penalty shootout success against Colombia 2018 and Denmark 2021 followed this investment.' },
  ],

  // ── gt1: The Greatest Ever ─────────────────────────────────
  gt1: [
    { q: 'What statistical milestone makes Lionel Messi\'s 2011-12 La Liga season almost incomprehensible by normal standards?',
      difficulty: 3, a: 2,
      opts: ['He assisted every Barcelona goal that season', 'He scored in every league match', 'He scored 50 La Liga goals in a single season — a record that had stood at 38 for 60 years', 'He played every minute of every match'],
      exp: '50 goals in 37 La Liga appearances. The previous record was 38 — he shattered it by 32%. No player in major European league history has matched it since.' },
    { q: 'How many Ballon d\'Or awards has Lionel Messi won — and what makes this controversial to some?',
      difficulty: 3, a: 3,
      opts: ['5 — uncontroversial', '6 — considered fair', '7 — considered unfair to Cristiano Ronaldo', '8 — some argue the 2023 award was influenced by his World Cup win rather than club-season performance'],
      exp: 'Messi\'s 2023 award (his 8th) came after Inter Miami\'s poor MLS season — critics argued it was rewarding the World Cup win in retrospect. Erling Haaland\'s Champions League winner\'s season at City was the counterargument.' },
    { q: 'What argument do Ronaldo\'s supporters make when comparing him to Messi statistically?',
      difficulty: 4, a: 1,
      opts: ['Ronaldo never lost a final', 'Ronaldo achieved comparable goal records across multiple leagues and countries — not just the strongest league in Spain — and won trophies at three different clubs at the highest level, demonstrating adaptability Messi has never needed to demonstrate', 'Messi\'s stats are calculated incorrectly', 'Ronaldo won more World Cups'],
      exp: 'The strongest counter to Messi\'s case is universality — Ronaldo performed at elite level in England, Spain, Italy, and Portugal. Messi\'s peak came in the same system at the same club for a decade. Both cases are intellectually serious.' },
  ],

  // ── gt2: Ultimate Tactics ──────────────────────────────────
  gt2: [
    { q: 'What tactical problem did Johan Cruyff\'s "three-line" principle solve?',
      difficulty: 4, a: 2,
      opts: ['How to create three forwards simultaneously', 'How to defend against three strikers', 'How to ensure no zone of the pitch is ever unoccupied — the team creates an unbreakable structure by having players in all three horizontal zones simultaneously', 'A system for teaching three tactical plans in the same match'],
      exp: 'Cruyff\'s three-line principle at Barcelona became the conceptual foundation for Guardiola\'s positional play — the pitch must never have an unoccupied zone.' },
    { q: 'What made the 2009-10 Internazionale Champions League win under Mourinho tactically extraordinary?',
      difficulty: 4, a: 3,
      opts: ['They played the most attractive football in Champions League history', 'They won using nine different formations', 'They spent the most money in history to win the trophy', 'They defeated the dominant Barcelona with the highest collective xG ever recorded in the tournament using an ultra-disciplined low block and devastating counter-attack, despite having 30% possession across the tie'],
      exp: 'Mourinho\'s 3-1 win at the Bernabeu remains one of football\'s greatest tactical performances — organised chaos, with Milito executing the counter-attack role perfectly. A masterclass in defeating superiority with intelligence.' },
  ],

  // ── gt3: History's Defining Moments ───────────────────────
  gt3: [
    { q: 'What made the 1954 World Cup "Miracle of Bern" historically significant for football tactics?',
      difficulty: 4, a: 1,
      opts: ['It was the first World Cup played on grass', 'West Germany defeated the dominant Hungarian "Mighty Magyars" (who had been unbeaten for 4 years) — demonstrating that tactical discipline and organisation could overcome apparent individual superiority', 'Hungary won their only World Cup', 'It was the first televised World Cup final'],
      exp: 'Hungary (with Puskas, Kocsis, Hidegkuti) were considered invincible — West Germany\'s structured 4-2-4 pressing system and ruthless counter-attack produced one of sport\'s greatest upsets and proved tactics could defeat talent.' },
    { q: 'Why is Liverpool\'s 2005 Champions League final comeback against AC Milan considered historically unrepeatable?',
      difficulty: 4, a: 3,
      opts: ['Liverpool won with 10 men', 'It was the longest final ever played', 'It was the highest-scoring final ever', '0-3 down at half-time against arguably the world\'s best club side, scoring three goals in six minutes through organised chaos and individual moments of brilliance — followed by a penalty shootout — is a combination of events that mathematics suggests may never occur again at this level'],
      exp: 'The probability of 0-3 at half-time → 3-3 → penalties → Liverpool win against that Milan team is estimated at less than 1%. Gerrard\'s header sparked the comeback that defied every statistical model.' },
  ],

  // ── gt4: The GOAT Final Challenge ─────────────────────────
  gt4: [
    { q: 'Which tactical system would most likely defeat Guardiola\'s current Manchester City?',
      difficulty: 4, a: 2,
      opts: ['A high press identical to City\'s own', 'Ultra-defensive deep block with nine behind the ball', 'A compact mid-block that denies half-spaces, presses triggers to disrupt build-up, then transitions rapidly with technically excellent forwards in wide channels — similar to what Real Madrid and Atletico have used', 'Playing with a 4-4-2 flat and man-marking Rodri'],
      exp: 'City are most vulnerable in transition moments when they press high and leave space behind — Real Madrid exploited this in 2022 and 2023. The answer is not sitting deep (City are patient) but disrupting the build-up phase and punishing with pace.' },
    { q: 'If you were building the "perfect footballer" using one quality from each elite player, which combination makes the strongest argument?',
      difficulty: 4, a: 1,
      opts: ['Messi\'s dribbling, Ronaldo\'s power, Mbappe\'s pace, Neymar\'s flair, Kane\'s finishing, Modric\'s passing', 'Ronaldo\'s movement and aerial ability, Messi\'s close control and vision, Modric\'s decision-making, De Bruyne\'s passing range, Van Dijk\'s positional reading, Alisson\'s distribution', 'Mbappe\'s pace, Haaland\'s finishing, Vinicius\'s flair, Bellingham\'s energy, Salah\'s directness, Ederson\'s kicking', 'Any combination makes an equally good argument — the concept of a perfect footballer is subjective and position-dependent'],
      exp: 'There is no correct answer — this is the point. Football\'s greatest debate is "greatest ever" and "perfect footballer" precisely because no single quality defines greatness. Movement without decision-making fails; vision without pace fails; strength without touch fails. The game requires a complete picture.' },
    { q: 'What does the concept of "legacy" mean in football beyond trophies and goals?',
      difficulty: 4, a: 3,
      opts: ['Trophies and goals ARE the only legitimate legacy measures', 'Legacy only applies to managers not players', 'Legacy is determined exclusively by popular vote', 'How a player or manager changed the way the game is played — Cruyff changed football\'s philosophy, Sacchi changed defensive organisation, Messi made technique + intelligence the primary currency — these changes outlast any individual career'],
      exp: 'Ferguson\'s legacy is academy development and competitive culture. Cruyff\'s is the positional play system now used across five continents. Legacy asks what you left behind that changed what came after you.' },
  ],

  // ── biz2: Club Structure & Football Management ────────────
  biz2: [
    { q: 'What does a Sporting Director do at a modern football club?',
      difficulty: 3, a: 1,
      opts: ['Manage match-day operations and ticket sales', 'Oversee the football strategy — identifying transfer targets, managing the academy pipeline, working with the manager on squad building and long-term planning', 'Coach the first team on behalf of the manager', 'Handle TV rights negotiations only'],
      exp: 'The Sporting Director role (Monchi at Sevilla and Roma, Michael Edwards at Liverpool) is now considered as important as the manager — they provide the football intelligence that drives recruitment.' },
    { q: 'Why do some clubs deliberately build a "playing style philosophy" that runs from the academy to the first team?',
      difficulty: 4, a: 2,
      opts: ['Because UEFA requires philosophical consistency', 'To save money on coaching staff', 'So players develop the same patterns, positioning principles, and decision-making habits from age 8 upwards — meaning they arrive in the first team already knowing the system', 'To prevent managers from changing tactics'],
      exp: 'Ajax, Barcelona, and Manchester City all use this model — a player developed through their academy is "pre-loaded" with the club\'s tactical DNA. This reduces transition time and increases cohesion at first-team level.' },
  ],

  // ── biz3: Transfers: How They Really Work ─────────────────
  biz3: [
    { q: 'What is a "release clause" in a player\'s contract?',
      difficulty: 2, a: 3,
      opts: ['A clause that allows the player to leave at the end of their contract', 'A clause freeing the player if the club gets relegated', 'A clause allowing the manager to release (drop) the player from the squad', 'A predetermined fixed fee written into a contract that any club can trigger to sign the player — bypassing negotiation'],
      exp: 'Neymar\'s €222m release clause triggered by PSG, Mbappe\'s clause, and Griezmann\'s €100m clause are the most famous examples — the buying club pays the fee directly, the selling club cannot refuse.' },
    { q: 'What is "co-ownership" in Italian football history and why was it banned?',
      difficulty: 4, a: 1,
      opts: ['Two clubs jointly funding a stadium', 'A system where two clubs jointly owned a player — splitting costs, rights, and future sell-on fees — banned in 2015 because it created conflicts of interest, potential match-fixing incentives, and opaque financial arrangements', 'A rule allowing two clubs to share the same youth academy', 'Joint kit sponsorship between rival clubs'],
      exp: 'Comproprietà allowed clubs to half-own players and resolve joint ownership at the end of each season by auction — creating serious governance problems and FIFA eventually made FIFA ban the practice globally.' },
  ],

  // ── biz4: Getting Scouted: The Path to Pro ─────────────────
  biz4: [
    { q: 'At what age do top academies in England typically try to identify talent?',
      difficulty: 2, a: 2,
      opts: ['Under 16 only', 'Under 18 only', 'From under-9 (age 8-9) — though formal registration with academies begins at Under-9 level under EPPP rules', 'Only at under-21 level'],
      exp: 'Elite club academies in England (Category 1 and 2) begin formal recruitment at U9 — though the best clubs watch players from as young as 6-7 in grassroots football.' },
    { q: 'What is the EPPP (Elite Player Performance Plan) in English football?',
      difficulty: 3, a: 3,
      opts: ['A national league for academy players', 'A system for ranking academy coaches', 'A program allocating international duty for dual-nationality players', 'A framework introduced in 2012 that restructured youth development in England — creating a tiered academy system (Category 1-4) with increased coaching hours, better facilities, and more flexible compensation arrangements between clubs'],
      exp: 'EPPP was controversial because it allowed big clubs to sign young players from smaller academies for minimal compensation — but it dramatically increased coaching investment and produced a generation of England internationals.' },
  ],

};

// ── AGE PATHS — chapter visibility by minimum age ─────────────
// Used by initLearn() to filter chapters appropriately.
var CHAPTER_AGE_PATH = {
  // Under-9 see only these (Foundation path)
  FOUNDATION: ['f1','f2','f3','f4','f5','r1','g1'],
  // Under-12 see Foundation + these (Building path)
  BUILDING:   ['f6','f7','f8','f9','f1','f2','f3','f4','f5',
                'r1','r2','t1','t2','t3','s1','m1','d1','g1','gk2',
                'w1','fb1','str1','str2','str3','mid1','mid2','mid3',
                'def1','def2','wig1','wig2','gkp1'],
  // Under-14 see Building + these (Developing path)
  DEVELOPING: ['ta4','ta5','ta6','ta7','ta8','ta9','ta10',
                'r3','r4','an1','mg1','mg2','fc1','fc2',
                'w2','fb2','gk3','biz1','biz2','biz3','biz4'],
  // 14+ see everything (Full path including Superstar/GOAT)
  FULL:       ['ss1','ss2','ss3','ss4','ss5','ss6',
                'gt1','gt2','gt3','gt4','man1','man2','p1','p2'],
};

// ── AUTO-MERGE expansion questions into ALL_CHAPTERS ──────────
if (typeof ALL_CHAPTERS !== 'undefined') {
  ALL_CHAPTERS.forEach(function(ch) {
    var extras = EXPANSION_QUESTIONS[ch.id];
    if (extras && extras.length > 0) {
      // Avoid duplicate questions
      var existingQs = new Set((ch.questions || []).map(function(q) {
        return q.q.substring(0, 30);
      }));
      extras.forEach(function(q) {
        if (!existingQs.has(q.q.substring(0, 30))) {
          if (!ch.questions) ch.questions = [];
          ch.questions.push(q);
          existingQs.add(q.q.substring(0, 30));
        }
      });
    }
  });

  // Sort questions within each chapter by difficulty (d1→d2→d3→d4)
  // then shuffle within each difficulty band for variety
  ALL_CHAPTERS.forEach(function(ch) {
    if (!ch.questions || ch.questions.length === 0) return;

    // Group by difficulty
    var bands = {1:[], 2:[], 3:[], 4:[]};
    ch.questions.forEach(function(q) {
      var d = q.difficulty || 2;
      if (!bands[d]) bands[d] = [];
      bands[d].push(q);
    });

    // Shuffle within each band
    Object.keys(bands).forEach(function(d) {
      var arr = bands[d];
      for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
    });

    // Rebuild in order: d1, d2, d3, d4
    ch.questions = bands[1].concat(bands[2]).concat(bands[3]).concat(bands[4]);
  });

  console.log('PitchIQ data-expansion.js: questions expanded and sorted by difficulty');
}
