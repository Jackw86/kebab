'use strict';

// ============================================================
//  PitchIQ — data-daily.js
//  Daily Challenge Pool — 60 questions covering all topics
//  Date-seeded shuffle ensures a fresh set every calendar day
// ============================================================

var DAILY_POOL = [

  // ── RULES ──────────────────────────────────────────────────
  { cat:'Rules', q:'How many players are on the pitch per team?', a:3,
    opts:['9','10','12','11'],
    exp:'11 per side — a match can continue with as few as 7.' },

  { cat:'Rules', q:'A goal kick is awarded when…', a:0,
    opts:['The attacking team last touched the ball over the goal line','The goalkeeper makes a save from open play','The ball goes out for a throw-in near the penalty area','A penalty kick is saved'],
    exp:'Goal kick: the attacking team last touched it before it crossed the goal line without a goal.' },

  { cat:'Rules', q:'You CANNOT be offside from which restart?', a:1,
    opts:['An open-play pass from your goalkeeper','A corner kick, throw-in or goal kick','A free kick taken inside your own half','A penalty kick that rebounds into play'],
    exp:'Offside does not apply from corners, throw-ins or goal kicks — these are all dead-ball restarts.' },

  { cat:'Rules', q:'DOGSO stands for…', a:2,
    opts:['Deliberate Off-Side Goal-Scoring Offence','Direct Or Goalward Shot Opportunity','Denying an Obvious Goal-Scoring Opportunity','Dangerous Or Gross Sporting Offence'],
    exp:'DOGSO is a red-card offence — denying a clear goalscoring chance by fouling the attacker.' },

  { cat:'Rules', q:'What does "advantage" mean when the referee waves play on?', a:1,
    opts:['The foul is ignored and will not be reviewed','Advantage — the fouled team keeps the ball so stopping would punish them','The clock is being stopped','An indirect free kick will be given once the ball goes out'],
    exp:'Advantage lets the fouled team keep momentum. The referee can still card the fouler at the next stoppage.' },

  { cat:'Rules', q:'How long is each half of a standard match?', a:2,
    opts:['30 minutes','40 minutes','45 minutes','60 minutes'],
    exp:'45 minutes per half plus stoppage time added by the referee.' },

  { cat:'Rules', q:'A handball is an offence when the arm is in…', a:0,
    opts:['An unnatural position that makes the body bigger OR the contact is deliberate','Any position at all','Only when clearly trying to handle the ball','Only when it directly prevents a goal'],
    exp:'Context matters — the arm position and intent both factor in.' },

  { cat:'Rules', q:'What is a "direct free kick"?', a:3,
    opts:['Any free kick taken quickly','A free kick in your half played forward','A free kick where a teammate must touch first','A free kick where the ball can go straight into goal without touching another player'],
    exp:'Direct free kicks can score without needing a touch from a teammate.' },

  { cat:'Rules', q:'What is a "two-footed tackle"?', a:1,
    opts:['Using both feet in training','A tackle where both feet leave the ground — typically excessive force and a red card','A legal tackle technique','Only a yellow card'],
    exp:'Two-footed tackles are almost always excessive force — the lack of control and impact makes them red cards.' },

  { cat:'Rules', q:'Can you score directly from a throw-in?', a:2,
    opts:['Yes — it counts as a goal','Only if it bounces in','No — a goal cannot be scored directly from a throw-in','Only in extra time'],
    exp:'No direct goal from a throw-in — if it goes straight in, the opposition get a goal kick.' },

  // ── TACTICS ────────────────────────────────────────────────
  { cat:'Tactics', q:'What does "pressing high" mean?', a:1,
    opts:['Pressing opponents deep in your own half','Pressing opponents aggressively in their own half to win the ball high up the pitch','Pressing only when the ball is played backward','Pressing with your strikers but keeping midfielders back'],
    exp:'A high press wins the ball close to the opponent\'s goal — creating short scoring opportunities.' },

  { cat:'Tactics', q:'What is a "false 9"?', a:2,
    opts:['A centre-forward who only plays on the right side','A striker who avoids shooting','A striker who drops deep into midfield, dragging defenders and creating space in behind','A winger who cuts inside'],
    exp:'Guardiola perfected the false 9 — when Messi dropped deep, defenders faced an impossible choice.' },

  { cat:'Tactics', q:'What does a "double pivot" provide?', a:0,
    opts:['Two defensive midfielders who screen the back four','Two wingers who play very wide','Two strikers in a 4-4-2','Two overlapping full-backs'],
    exp:'The double pivot gives the back four protection and two reliable passing options in the centre.' },

  { cat:'Tactics', q:'What does "width" do for an attacking team?', a:3,
    opts:['It makes the pitch seem smaller','It allows the full-backs to push forward without risk','It ensures wingers can cross from deep','Stretches the defence sideways, opening gaps centrally for midfielders and strikers'],
    exp:'Width pins defenders wide — freeing the central zones for combinations through the middle.' },

  { cat:'Tactics', q:'What is "gegenpressing"?', a:1,
    opts:['A slow, patient style used by deep defensive teams','Immediate counter-pressing the instant you lose the ball — when the opponent is disorganised','Pressing only in your own half','A press reserved for the final 15 minutes'],
    exp:'Klopp\'s Gegenpressing exploits the transition moment — win it back within 5 seconds.' },

  { cat:'Tactics', q:'What is a "press trigger"?', a:3,
    opts:['The whistle that signals pressing after a goal kick','A verbal cue from the manager','The attacking team completing five consecutive passes','A pre-agreed situation that signals the whole team to press simultaneously'],
    exp:'Press triggers make pressing organised and coordinated. One player going while others don\'t is worse than not pressing at all.' },

  { cat:'Tactics', q:'What does PPDA measure?', a:0,
    opts:['Passes Permitted per Defensive Action — lower = more intense pressing','Points Per Draw Away','Passes Per Defensive Area','Player Performance Data Analysis'],
    exp:'A team with PPDA of 6 presses far more intensely than one with PPDA of 14.' },

  { cat:'Tactics', q:'What is a "half-space" in football?', a:1,
    opts:['The area directly in front of the goalkeeper','The zone between the winger and centre-forward — diagonally dangerous and hardest to defend','The centre-circle area','The space behind the full-back'],
    exp:'The half-space is the most dangerous attacking zone — players there can shoot, play through-balls or combine.' },

  { cat:'Tactics', q:'What is the key advantage of a 3-5-2 formation?', a:2,
    opts:['Three strikers give greater attacking threat','The goalkeeper has better distribution options','Midfield overload through five central players plus defensive coverage from three centre-backs','The formation creates an automatic offside trap'],
    exp:'Three CBs give security behind a midfield five that dominates central areas.' },

  { cat:'Tactics', q:'What is "playing in behind"?', a:3,
    opts:['Passing backward always','A defensive instruction','A goalkeeper technique','Using a pass into the space behind the defensive line to exploit the gap between defenders and goalkeeper'],
    exp:'Playing in behind the defence is the most direct path to goal — it eliminates the entire defensive structure.' },

  // ── TECHNIQUE ──────────────────────────────────────────────
  { cat:'Technique', q:'What is a "directional first touch"?', a:2,
    opts:['A touch that deliberately slows the ball down','Any first touch made with the weaker foot','A first touch that moves the ball into space for the next action before defenders can close','The first touch made with the instep'],
    exp:'Elite players weaponise their first touch — it eliminates a second touch and creates space.' },

  { cat:'Technique', q:'What does "jockeying" mean in defending?', a:0,
    opts:['Delaying the attacker — staying goalside, balanced and patient without committing to a tackle','Sprinting at the attacker at full pace','Retreating into the penalty area','Pressing aggressively from behind'],
    exp:'Jockeying is patience — low, side-on, on your toes. You\'re waiting for the attacker to make a mistake.' },

  { cat:'Technique', q:'For maximum power in a driven shot, which surface of the foot?', a:3,
    opts:['The inside of the foot','The toe','The outside','The laces (instep)'],
    exp:'Striking with the laces creates a clean, powerful contact. The foot must be locked and the ankle firm.' },

  { cat:'Technique', q:'What is a "step-over" designed to do?', a:1,
    opts:['Protect the ball by shielding it during a 1v1','Shift the defender\'s body weight to the wrong side before you burst past in the other direction','Create backspin on the ball','Signal to a teammate that a one-two is about to happen'],
    exp:'Timing is everything — the step-over works when executed just as the defender\'s weight commits to one side.' },

  { cat:'Technique', q:'What is "shielding the ball" in football?', a:2,
    opts:['Blocking the goalkeeper\'s view before a free kick','Pressing with your body to slow an attacker','Using your body as a legal barrier between the defender and the ball','Covering the ball with both feet'],
    exp:'Shielding lets you retain possession under pressure — your body legally blocks access to the ball.' },

  { cat:'Technique', q:'What does it mean to "cushion" a pass?', a:0,
    opts:['Withdrawing the receiving surface slightly on contact to absorb the ball\'s pace','Using the chest to control at head height','Slowing your run so the ball arrives slower','Using the outside of the boot to slow a through-ball'],
    exp:'Cushioning — withdrawing the foot on contact — kills the ball\'s pace and sets it perfectly for the next action.' },

  { cat:'Technique', q:'What is a "nutmeg"?', a:1,
    opts:['A type of foul','Passing the ball through an opponent\'s legs','A heading technique','A goalkeeper save'],
    exp:'A nutmeg is both effective and psychologically deflating for the defender.' },

  { cat:'Technique', q:'What is an "open body position" when receiving?', a:3,
    opts:['Standing with arms wide','Facing the wrong way deliberately','Only used by midfielders','Angling your body so you can see both the ball and the pitch when you receive'],
    exp:'An open body lets you see teammates, space and opponents before the ball arrives.' },

  // ── HISTORY & ICONS ────────────────────────────────────────
  { cat:'History', q:'Who won the World Cup as both a player and a manager?', a:1,
    opts:['Pelé','Franz Beckenbauer','Johan Cruyff','Zinedine Zidane'],
    exp:'Beckenbauer won the 1974 World Cup as captain of West Germany and the 1990 World Cup as manager.' },

  { cat:'History', q:'Which club developed "Total Football" in the 1970s?', a:3,
    opts:['Bayern Munich','Liverpool FC','FC Barcelona','Ajax Amsterdam'],
    exp:'Ajax under Rinus Michels and Johan Cruyff created Total Football.' },

  { cat:'History', q:'How many World Cups has Brazil won?', a:0,
    opts:['5','4','3','6'],
    exp:'Brazil leads all nations with five World Cup titles: 1958, 1962, 1970, 1994 and 2002.' },

  { cat:'History', q:'What was significant about Hungary beating England 6-3 at Wembley in 1953?', a:2,
    opts:['It was the first ever football match played under floodlights at Wembley','It was the first World Cup qualifier played on English soil','It was England\'s first ever home defeat to non-British opposition','It was the first match where a referee used a yellow card'],
    exp:'Hungary\'s tactical superiority — especially the false 9 of Hidegkuti — was so complete it changed football thinking globally.' },

  { cat:'History', q:'What is the "Cruyff Turn"?', a:1,
    opts:['A full-body rotation used to generate power in a driven shot','Faking to pass or cross, then dragging the ball behind the standing leg and turning 180 degrees','A defensive technique for covering a runner','A set-piece routine'],
    exp:'Cruyff unveiled it at the 1974 World Cup against Sweden. It has been taught in academies worldwide ever since.' },

  { cat:'History', q:'In which year was the Premier League founded?', a:2,
    opts:['1985','1988','1992','1996'],
    exp:'The Premier League launched in August 1992 after the First Division clubs broke away from the Football League.' },

  { cat:'History', q:'What tactical innovation is Jurgen Klopp most associated with?', a:0,
    opts:['Gegenpressing — the immediate counter-press after losing possession','Tiki-taka possession','Deep defensive blocks','Three-at-the-back systems'],
    exp:'Klopp\'s gegenpressing redefined pressing football — win the ball back in 6 seconds or drop into shape.' },

  // ── ANALYTICS ──────────────────────────────────────────────
  { cat:'Analytics', q:'What does "Expected Goals (xG)" measure?', a:2,
    opts:['The total number of shots on target a team produces per match','A player\'s historical goal-scoring record','The statistical probability that a specific shot results in a goal, based on position, angle and assist type','The number of goals a team is expected to concede'],
    exp:'xG tells you whether a team deserved to score more or fewer goals. Over a season, results tend to converge toward xG.' },

  { cat:'Analytics', q:'What does a team\'s PPDA of 5.0 tell you?', a:0,
    opts:['The first team presses extremely aggressively — allowing only 5 passes before a defensive action','The first team scores significantly more goals from open play','The first team has far better individual defenders','The first team plays a much slower, patient style'],
    exp:'PPDA is a direct intensity comparison — 5.0 is elite-level pressing. Liverpool under Klopp regularly posted under 7.' },

  { cat:'Analytics', q:'A progressive pass is best defined as…', a:3,
    opts:['Any pass played at pace into the final third','A pass played first-time without controlling the ball','A long diagonal pass to switch play','A pass that significantly advances the ball toward the opponent\'s goal'],
    exp:'Progressive passing separates teams that genuinely threaten from those that simply move the ball.' },

  { cat:'Analytics', q:'What does "xA" (expected assists) measure?', a:2,
    opts:['Extra Assists in a game','Attack rating for a player','The probability that a specific pass leads to a goal','A goalkeeper metric'],
    exp:'xA separates chance creation quality from conversion — a player with 10 xA who got 5 actual assists was unlucky, not bad.' },

  // ── POSITIONS & ROLES ──────────────────────────────────────
  { cat:'Positions', q:'What does a "box-to-box midfielder" contribute?', a:0,
    opts:['Full contribution in both penalty areas — equal attacking intent and defensive work-rate throughout','A central midfielder who concentrates primarily on attacking','A midfielder who stays close to the defensive line and rarely ventures forward','A player who covers the space between the two central midfielders'],
    exp:'Box-to-box midfielders are the engine of the team. Gerrard, Lampard, Vieira — defined by contributing fully at both ends.' },

  { cat:'Positions', q:'What does a "pivot" (holding midfielder) primarily do?', a:2,
    opts:['A wide midfielder who cuts inside','An attacking midfielder who drops deep to receive under pressure','A defensive midfielder who screens the back four, breaks up play and distributes calmly','A centre-forward who drops into midfield'],
    exp:'The pivot protects the back four and distributes — Busquets, Casemiro, Fernandinho.' },

  { cat:'Positions', q:'What is a "blindside run" in attacking play?', a:1,
    opts:['Sprinting flat out in behind the last defender along the touchline','Making a run where the defender cannot see you without turning — arriving in their blind spot','A diagonal cut from the flank across the face of goal','Running directly at the opposition goalkeeper'],
    exp:'Blindside runs exploit the defender\'s field of vision — you arrive in the space they can\'t see without turning.' },

  { cat:'Positions', q:'What does "hold-up play" mean for a striker?', a:3,
    opts:['Deliberately running slowly to preserve energy','Staying as close to the defensive line as possible','Shooting from range early in a match','Receiving with back to goal, shielding under pressure and linking play for arriving teammates'],
    exp:'Hold-up play turns a lone striker into the team\'s pivot — buying time for teammates to advance.' },

  { cat:'Positions', q:'What is "cover shadowing" in defensive play?', a:0,
    opts:['Positioning your body to block the passing lane to a specific opponent without marking them directly','Following the nearest attacker wherever they run','Dropping deeper than your defensive line to cover space against long balls','Moving to the near post during a corner'],
    exp:'Cover shadowing removes a player from the game without engaging them — you\'re blocking the lane, not the player.' },

  { cat:'Positions', q:'When should a goalkeeper "narrow the angle"?', a:2,
    opts:['When a cross is played in from a wide position','When taking a goal kick to increase accuracy','When an attacker is through on goal — coming off the line reduces the visible target','When organising the defensive wall for a direct free kick'],
    exp:'Moving off your line toward the attacker makes the visible goal much smaller — forcing them into one corner.' },

  { cat:'Positions', q:'What is the "sweeper-keeper"?', a:3,
    opts:['A goalkeeper who sweeps the pitch after the match','A goalkeeper who stays on the goal line at all times','A goalkeeper who uses primarily their feet to distribute','A goalkeeper who comes off the line proactively to deal with through balls'],
    exp:'The sweeper-keeper extends the defensive line — Neuer popularised it. They must read the game like an outfield player.' },

  // ── MENTAL GAME ────────────────────────────────────────────
  { cat:'Mental', q:'What is "composure" in football?', a:1,
    opts:['The ability to run faster than opponents in the final 15 minutes','Staying calm and executing good decisions and technique even in high-pressure moments','A technique for breathing during penalty kicks','The physical quality that allows sustained sprint speed late in a game'],
    exp:'Composure is trainable — the more pressure situations you face in training, the calmer you become in matches.' },

  { cat:'Mental', q:'What is a "reset routine" used for in elite sport?', a:3,
    opts:['A weekly recovery programme combining ice baths, massage and nutrition','A tactical re-briefing at half-time','A warm-up sequence each player performs before every match','A personal ritual used after a mistake to mentally separate the error from the next action'],
    exp:'Nadal\'s pre-serve rituals, goalkeepers touching the post — these create a mental gap between mistake and next moment.' },

  { cat:'Mental', q:'What is "intrinsic motivation" in football?', a:2,
    opts:['The natural physical advantage from genetics','Motivation driven by external rewards — money, trophies, praise','Being driven from within — love of the game, desire to improve and personal goals','The competitive instinct triggered by facing stronger opposition'],
    exp:'Intrinsically motivated players train when no one is watching and push themselves without external pressure.' },

  { cat:'Mental', q:'What does "playing with freedom" mean?', a:0,
    opts:['Performing without fear of failure — expressing yourself and making decisions instinctively without hesitation','Playing without tactical instructions','A style where dribbling is prioritised over teamwork','Playing without physical restraint'],
    exp:'Playing with freedom is the mental state where training becomes automatic — decisions happen before conscious thought.' },

  { cat:'Mental', q:'What is "resilience" in a footballing context?', a:1,
    opts:['Physical strength only','The ability to recover from setbacks — missed chances, bad games, injuries — and return to full performance level','Never losing','A genetic trait'],
    exp:'Resilience is the most important mental quality — even the greatest players go through poor runs; resilience gets them through.' },

  // ── FITNESS ────────────────────────────────────────────────
  { cat:'Fitness', q:'What type of fitness is most important for football?', a:1,
    opts:['Pure endurance — the ability to maintain a steady pace for 90 minutes','Repeated sprint ability — sprinting, recovering quickly, and sprinting again throughout the match','Maximum strength — the ability to produce peak power in a single effort','Flexibility — a wide range of motion'],
    exp:'Elite footballers sprint 50-80 times per match over short distances. Recovering between those sprints is the key quality.' },

  { cat:'Fitness', q:'The most important recovery window after a match is…', a:3,
    opts:['The night after the match — deep sleep is when muscle repair peaks','24 hours post-match when inflammation has subsided','48 hours after the match','Within 30 minutes of the final whistle — carbohydrate and protein intake significantly speeds recovery'],
    exp:'The 30-minute window post-match is when glycogen replenishment and protein synthesis are most efficient.' },

  // ── FORMATION & SYSTEMS ────────────────────────────────────
  { cat:'Tactics', q:'In a 4-3-3, what is the primary role of the two wide forwards?', a:0,
    opts:['To stay wide and pin back opposition full-backs, creating central space for the striker and midfielders','To drift inside and play as attacking midfielders','To press from deep positions','To play on the same side as the ball at all times'],
    exp:'Wide forwards in a 4-3-3 pin full-backs — opening the central corridor for the striker and midfielders.' },

  { cat:'Tactics', q:'What is the key advantage of a 3-5-2?', a:2,
    opts:['Three strikers give greater attacking threat','The goalkeeper has better distribution options','Midfield overload through five central players plus defensive coverage from three centre-backs','The formation creates an automatic offside trap'],
    exp:'Three at the back with wing-backs gives both width AND cover simultaneously.' },

  // ── GOALKEEPER ─────────────────────────────────────────────
  { cat:'Goalkeeper', q:'What is the correct ready position for a goalkeeper?', a:1,
    opts:['Standing tall with arms at sides, weight slightly on the back foot','On toes with weight slightly forward, hands up and ready, knees slightly bent for balance','Crouched very low with hands on knees','One foot forward in a staggered stance with arms crossed'],
    exp:'The ready position allows explosive movement in any direction. On toes, slightly forward — never flat-footed.' },

  { cat:'Goalkeeper', q:'What is "distribution" for a goalkeeper?', a:3,
    opts:['Sharing equipment','Kicking it long always','A technique for set pieces only','How the goalkeeper restarts play — and the quality and intelligence of those restarts'],
    exp:'Modern goalkeepers are the first playmakers — distribution quality is as important as shot-stopping.' },

  // ── SET PIECES ─────────────────────────────────────────────
  { cat:'Set Pieces', q:'What is "zonal marking" at corners?', a:0,
    opts:['Players defend a specific zone of space and attack any ball entering their area, rather than marking an individual','Each defender is assigned to mark the nearest opposition player','A goalkeeper-specific role where they command the entire box','Only used by teams defending with a very low defensive block'],
    exp:'Zonal marking means you own an area — you attack any ball that enters it. Both systems have strengths and weaknesses.' },

  { cat:'Set Pieces', q:'What is an "inswinging" corner?', a:1,
    opts:['A corner that curves away from goal — making it difficult for the goalkeeper to judge','A corner with spin that curves toward the goal — creating uncertainty for both defenders and goalkeeper','A short corner played to the nearest teammate','An illegal delivery'],
    exp:'Inswinging corners curve toward goal — the keeper must decide early whether to come or stay.' },

  // ── TRIVIA ─────────────────────────────────────────────────
  { cat:'Trivia', q:'What xG does a penalty kick have?', a:2,
    opts:['0.95 — almost certain goal','0.88','0.76 — lower than you might think','0.65'],
    exp:'A penalty is only 0.76 xG — meaning top goalkeepers save roughly 1 in 4. The psychological pressure makes it feel like a certainty.' },

  { cat:'Trivia', q:'What does "tiki-taka" primarily rely on?', a:0,
    opts:['Short passing, constant movement and high pressing to regain possession immediately when lost','Long diagonal passes to exploit space behind a high line','Individual dribbling combined with fast vertical transitions','A deep defensive block with fast counter-attacking football'],
    exp:'Tiki-taka — perfected by Guardiola\'s Barcelona — controls games through relentless short passing and pressing.' },

  { cat:'Trivia', q:'What is a "brace" in football?', a:3,
    opts:['A protective guard worn under socks','A header that hits the crossbar and bounces','A tackle that results in a free kick','Two goals scored by the same player in a single match'],
    exp:'Score two goals in one match and you\'ve got a brace. Three is a hat-trick.' },

  { cat:'Trivia', q:'Who holds the record for most Premier League goals scored?', a:1,
    opts:['Frank Lampard','Alan Shearer','Wayne Rooney','Andrew Cole'],
    exp:'Alan Shearer scored 260 Premier League goals — a record that has stood since 2006.' },

  { cat:'Trivia', q:'What country has won the most FIFA World Cups?', a:0,
    opts:['Brazil — 5 titles','Germany — 4 titles','Italy — 4 titles','Argentina — 3 titles'],
    exp:'Brazil leads with 5 World Cup victories: 1958, 1962, 1970, 1994 and 2002.' },

];

// ─── Day-seeded daily questions ───────────────────────────────
function getDailyQuestions(count, position) {
  count = count || 10;
  position = position || 'All-Rounder';
  var today = new Date().toDateString();

  // Seed from date + position
  var seed = 0;
  var dateStr = today + position;
  for (var i = 0; i < dateStr.length; i++) {
    seed = (seed * 31 + dateStr.charCodeAt(i)) | 0;
  }
  function lcg() { seed = (seed * 1664525 + 1013904223) | 0; return Math.abs(seed); }

  // Shuffle with seeded RNG
  var pool = DAILY_POOL.slice();
  for (var j = pool.length - 1; j > 0; j--) {
    var k = lcg() % (j + 1);
    var tmp = pool[j]; pool[j] = pool[k]; pool[k] = tmp;
  }

  return pool.slice(0, count);
}

function getTodaysFeaturedQuestion() {
  return getDailyQuestions(1)[0] || null;
}

console.log('PitchIQ data-daily.js loaded —', DAILY_POOL.length, 'questions in pool');
