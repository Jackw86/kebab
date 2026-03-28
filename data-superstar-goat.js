'use strict';

// ============================================================
//  PitchIQ — data-superstar-goat.js
//  Superstar zone (6 chapters) + GOAT zone (4 chapters)
//  High difficulty — D3/D4 questions throughout
//  Load AFTER all other data files
// ============================================================

var SUPERSTAR_CHAPTERS = [

  { id:'ss1', title:'Elite Decision Making', emoji:'⚡',
    cat:'Superstar', xp:160, order:100,
    desc:'How the world\'s best players think three moves ahead.',
    questions:[
      { q:'What is "cognitive load" in football and why does it matter?', difficulty:3, a:2,
        opts:['The physical weight of decision-making on the body','How many passes a player makes per game','The mental effort required to process information and decide actions','A coaching method for young players'],
        exp:'Cognitive load determines how quickly a player can process information and act. Elite players reduce it by scanning early and pre-planning decisions.' },
      { q:'What does it mean to play "in the shadow of a defender"?', difficulty:3, a:1,
        opts:['Staying directly behind a defender to avoid the ball','Positioning in a space where a defender cannot see you without turning','Running faster than a defender','Marking a defender tightly'],
        exp:'Being in a defender\'s shadow means you\'re in their blindspot — they must turn to see you, giving you a fraction of extra time.' },
      { q:'What is "third-man running" in elite football?', difficulty:4, a:3,
        opts:['The third substitute entering the pitch','A tactical drill with three players','A specific formation used in Germany','When two passes are played and a third player runs onto the second'],
        exp:'Third-man running is one of football\'s most powerful patterns. Player A passes to B, B plays to C, but meanwhile A has run to receive back from C — creating overloads.' },
      { q:'Why do elite midfielders deliberately slow the tempo at certain moments?', difficulty:4, a:0,
        opts:['To draw the opposition out of shape and create space in behind','To conserve energy for the final minutes','To frustrate the crowd','Because they are tired from pressing'],
        exp:'Slowing tempo invites the opposition to press higher, which creates space in behind for runners. Pirlo, Busquets, and Xavi all used this deliberately.' },
      { q:'Who is credited with first bringing juego de posición to FC Barcelona as head coach?', difficulty:4, a:2,
        opts:['Louis van Gaal','Frank Rijkaard','Johan Cruyff — who managed Barcelona 1988-1996 and built La Masia around positional concepts','Pep Guardiola — who invented the entire system from scratch'],
        exp:'Cruyff built the foundation — his Dream Team era (1988-96) introduced positional principles at Barcelona. Guardiola then elevated and codified those ideas.' },
      { q:'What does "breaking lines" mean tactically?', difficulty:3, a:3,
        opts:['Playing long balls over the defence','Physical foul play to stop attacks','Exploiting spaces between wide players','Playing passes that bypass an entire line of the opposition structure, creating immediate numerical advantage'],
        exp:'A line-breaking pass skips over a defensive or midfield line in one action — instantly putting the team in a more dangerous position.' },
      { q:'What is the purpose of "circulation" in possession-based football?', difficulty:3, a:1,
        opts:['Rotating goalkeepers regularly','Moving the ball laterally to shift the opposition shape and open vertical passing lanes','A warm-up drill for youth players','A defensive transition principle'],
        exp:'Circulation — patient lateral passing — forces the opposition to shift as a unit. The moment they shift too far, a gap opens.' },
      { q:'What is "half-space" in positional play?', difficulty:4, a:2,
        opts:['The centre circle area','A zone used only in 3-5-2 formations','The channel between the central zone and the wide zone — extremely dangerous for combinations and shots','The area directly behind the penalty spot'],
        exp:'The half-spaces are among the most dangerous areas of the pitch. When a player receives here facing goal, they can shoot, play in behind, or combine.' },
      { q:'Why do top teams aim for "verticality" in possession?', difficulty:4, a:0,
        opts:['To progress the ball quickly through the lines before the opponent can organise their defensive shape','To tire opponents out by making them track back','Because horizontal passing leads to offside traps','Referees award more free kicks for forward play'],
        exp:'Vertical play disrupts opponent organisation. A vertical pass into the half-space forces defenders to react before they are set.' },
      { q:'What is "pressing intensity" measured by in modern analytics?', difficulty:3, a:1,
        opts:['The number of yellow cards won through pressing','PPDA — passes allowed per defensive action — lower = more intense pressing','The average distance players sprint during the press','The number of turnovers won in the final third'],
        exp:'PPDA (Passes Per Defensive Action) is the key pressing metric. Liverpool under Klopp regularly recorded under 8 PPDA.' },
    ]
  },

  { id:'ss2', title:'Set Piece Mastery', emoji:'📐',
    cat:'Superstar', xp:160, order:101,
    desc:'Why set pieces win matches at the highest level — and how they work.',
    questions:[
      { q:'Approximately what percentage of goals in elite football come from set pieces?', difficulty:3, a:2,
        opts:['Around 10%','Around 20%','Between 28-35%','Over 50%'],
        exp:'Research consistently shows 28-35% of elite goals come from set pieces — corners, free kicks, throw-ins and penalties.' },
      { q:'What is a "blocking run" in a corner routine?', difficulty:3, a:0,
        opts:['A predetermined run by a non-target player whose purpose is to obstruct a defender and free the target man','A run made by the corner taker to retrieve a short corner','A goalkeeper technique to block the near post','A pressing trigger from a corner kick restart'],
        exp:'Blocking runs are carefully choreographed — Player A runs toward defender X not to receive the ball, but to legally obstruct X\'s movement.' },
      { q:'Why do many elite teams now favour short corners over direct deliveries?', difficulty:4, a:3,
        opts:['Because direct deliveries are now illegal in most competitions','Short corners waste less energy','To confuse the goalkeeper','To draw defenders out, create 2v1s wide, then deliver from a better angle with more defenders out of position'],
        exp:'Short corners force the opposition to make decisions — press or hold shape? If they press, gaps appear centrally.' },
      { q:'What is "zonal marking" at set pieces and what is its main weakness?', difficulty:4, a:1,
        opts:['Every defender marks man-to-man; weakness is communication','Defenders guard areas rather than specific players; the weakness is that powerful near-post runners can beat defenders to their zones','Using the goalkeeper to command the box; weakness is it exposes the keeper to fouls','A pressing trap after a set piece; weakness is transition exposure'],
        exp:'Zonal marking is proactive — defenders attack the ball in their zone. The weakness: if an attacker generates more momentum than the static defender, they win the header.' },
      { q:'What is the "second ball" and why do set-piece coaches obsess over it?', difficulty:3, a:2,
        opts:['The second corner kick in a sequence','A rehearsed move from a free kick where a second player shoots from the rebound zone','The ball that falls loose after a cleared set piece — positioning to win this determines who has possession and often leads to a second chance','The reserve ball given to the referee'],
        exp:'Cleared corners and free kicks create loose balls in and around the box. Teams that position to win these "second balls" generate far more chances.' },
      { q:'What percentage of penalties are scored in elite football?', difficulty:3, a:2,
        opts:['Around 60%','Around 70%','Around 78-82%','Over 90%'],
        exp:'Elite penalties convert at approximately 78-82%. The remaining 18-22% are saved, hit the post, or missed.' },
      { q:'What is the "penalty placement paradox"?', difficulty:4, a:0,
        opts:['Statistically, penalties aimed at the bottom corners are most successful, but the majority of players aim centrally because power overrides placement instinct under pressure','Penalties are equally likely to be scored regardless of placement','Keepers who dive save more penalties than those who stay central','Taller penalty takers score more penalties'],
        exp:'Analysis shows bottom corners have the highest scoring rate. Yet many players aim centrally under match pressure — the adrenaline overrides the rational analysis.' },
    ]
  },

  { id:'ss3', title:'The Football Business', emoji:'💼',
    cat:'Superstar', xp:155, order:102,
    desc:'How money, media and power really work in the modern game.',
    questions:[
      { q:'What is a "transfer fee" and who receives it?', difficulty:3, a:1,
        opts:['A fee paid to the player directly','The fee paid by the buying club to the selling club to release a player from their contract','A tax paid to FIFA on every international transfer','A fee paid to the player\'s agent only'],
        exp:'The transfer fee goes to the selling club, not the player. The player separately negotiates their own wages and signing-on fee with the new club.' },
      { q:'What is a "sell-on clause" in a transfer contract?', difficulty:3, a:2,
        opts:['A clause allowing a player to choose their next club','A contract extension option for the selling club','A provision entitling the original selling club to a percentage of any future transfer fee when the player is sold on again','A marketing rights clause'],
        exp:'Sell-on clauses protect smaller clubs who develop players — they ensure the original club receives a share when that value is realised.' },
      { q:'What does "FFP" (Financial Fair Play) aim to prevent?', difficulty:3, a:0,
        opts:['Clubs spending significantly more than they earn, preventing wealthy owners from buying unlimited success and creating an unlevel playing field','Players earning wages above the national average salary','Match-fixing and corruption in transfers','Clubs signing players from academies for below market value'],
        exp:'UEFA\'s FFP rules require clubs to not lose more than a set amount over a rolling period — to stop clubs from buying instant success.' },
      { q:'What is the "Bosman ruling" and why did it transform football?', difficulty:4, a:3,
        opts:['A 1995 UEFA ruling banning more than 3 foreign players per team','A FIFA regulation on minimum youth contract lengths','A 2003 court case establishing agent licensing requirements','A 1995 European Court ruling giving players freedom of movement when out of contract'],
        exp:'Jean-Marc Bosman\'s legal case fundamentally changed football\'s power balance. Before 1995, clubs could refuse to release a player\'s registration even after their contract expired.' },
      { q:'What is a "loan" transfer in football?', difficulty:3, a:1,
        opts:['When a club borrows money to fund a transfer','When a player temporarily moves to another club for a set period — usually the selling club retains registration and can recall them','A long-term transfer with deferred payment','When two clubs swap players of equal value'],
        exp:'Loans allow young players to gain experience without the parent club permanently losing them.' },
      { q:'What are "image rights" in football contracts?', difficulty:4, a:2,
        opts:['The right of a club to use the stadium\'s image','Legal ownership of photographs taken during matches','A player\'s commercial rights to their own name, likeness and image — often managed through a separate company for tax efficiency','Rights to broadcast match footage'],
        exp:'Top players often hold their image rights through a separate personal company — at a lower corporate tax rate than personal income tax.' },
      { q:'What is a "super-agent" and why do they hold significant power?', difficulty:4, a:2,
        opts:['An agent licensed to operate in more than 5 countries','An agent who also manages a club','An agent who represents multiple elite players simultaneously — giving enormous leverage because they can threaten to move multiple clients away from a club','An agent who works exclusively for one club'],
        exp:'Super-agents like Jorge Mendes represent dozens of elite players. If a club upsets them, they can steer multiple clients away — shaping transfer markets.' },
    ]
  },

  { id:'ss4', title:'Elite Sports Science', emoji:'🔬',
    cat:'Superstar', xp:155, order:103,
    desc:'The science behind peak performance at the very top level.',
    questions:[
      { q:'What is "GPS load management" and why do elite clubs use it?', difficulty:3, a:0,
        opts:['Tracking total distance, high-speed running and accelerations per session to prevent overtraining and manage injury risk scientifically','A navigation system helping players find optimal runs','GPS tracking used to prove distances run for bonus clauses','A broadcasting technology showing live player positions on TV'],
        exp:'Every elite player wears a GPS vest in training. The data tells coaches exactly how hard each player has worked — if overloaded, training is reduced.' },
      { q:'What is "VO2 max" and why is it relevant to footballers?', difficulty:3, a:2,
        opts:['Maximum heart rate in beats per minute','A recovery protein supplement','The maximum rate at which the body can consume oxygen during intense exercise — a key indicator of aerobic capacity','A measure of muscle fibre fast-twitch percentage'],
        exp:'VO2 max measures how efficiently the body uses oxygen. Elite footballers typically score 60-70 ml/kg/min — higher scores mean better ability to maintain intensity.' },
      { q:'What does "periodisation" mean in a football training programme?', difficulty:4, a:1,
        opts:['Playing different formations in different periods of a season','Structuring training across weeks and months to peak for the most important matches — alternating high and low intensity phases','Training on a pitch divided into zones by cones','A rest protocol for injured players'],
        exp:'Periodisation means planning the entire season in advance — players hit peak physical condition for cup finals, not mid-December.' },
      { q:'What is "lactate threshold training" and why is it important?', difficulty:4, a:2,
        opts:['Training at maximum sprint speed repeatedly until exhaustion','A recovery protocol involving gentle swimming','Training at the intensity just below the point where lactic acid accumulates faster than the body can clear it — raising this threshold improves the ability to sustain high intensity','A dietary protocol'],
        exp:'Your lactate threshold determines how long and how hard you can run before your legs fill with acid. Elite training raises this threshold.' },
      { q:'What is "eccentric loading" and why is it central to hamstring injury prevention?', difficulty:4, a:0,
        opts:['Exercises where the muscle lengthens under load (like the lowering phase of a Nordic curl) — the phase where hamstring tears occur, so training it builds resistance to the exact stress of sprinting','Weight training using machines','Training with unusual movement patterns to build proprioception','A recovery technique using ice and compression'],
        exp:'Hamstring tears almost always happen during the eccentric phase — Nordic curls, Romanian deadlifts and sprint mechanics training specifically target this phase.' },
      { q:'What does "HRV" (Heart Rate Variability) measure and how do clubs use it?', difficulty:3, a:1,
        opts:['The maximum heart rate in a sprint test','The variation in time between heartbeats — higher HRV indicates better recovery; clubs use it to decide training load for each player each day','A measure of how quickly heart rate returns to normal after exercise','The difference between maximum and resting heart rate'],
        exp:'HRV is measured every morning. A player whose HRV is low is showing signs of fatigue — the coach reduces load rather than risking injury.' },
      { q:'Why do elite nutritionists time carbohydrate intake specifically around matches?', difficulty:3, a:2,
        opts:['For psychological reasons only','Club sponsors require it','To maximise glycogen stores pre-match and accelerate replenishment post-match — because muscle glycogen is the primary fuel for high-intensity running','Carbohydrates are absorbed faster on match days due to adrenaline'],
        exp:'Glycogen is the premium fuel for the high-intensity sprints football demands. Eating high-GI carbohydrates 3-4 hours before maximises stores.' },
    ]
  },

  { id:'ss5', title:'World Football Cultures', emoji:'🌍',
    cat:'Superstar', xp:150, order:104,
    desc:'How football is played, thought about and felt differently across the world.',
    questions:[
      { q:'What is "tiki-taka" and which club most completely embodied it?', difficulty:3, a:2,
        opts:['An Italian pressing style developed by Arrigo Sacchi','A Brazilian dribbling technique','A Spanish possession philosophy based on short passes, high pressing and positional play — most completely embodied by Guardiola\'s Barcelona 2008-2012','A defensive system from Portugal'],
        exp:'Tiki-taka reached its peak with Guardiola\'s Barcelona and Spain 2008-2012. If you have the ball, the opponent can\'t score.' },
      { q:'What is "Total Football" (Totaalvoetbal) and who pioneered it?', difficulty:3, a:1,
        opts:['A Brazilian philosophy where all outfield players can score','A Dutch system pioneered by Rinus Michels at Ajax — where outfield players could fluidly interchange positions, requiring every player to be capable of playing any role','A German philosophy of high pressing','A modern data-driven approach'],
        exp:'Total Football revolutionised the game. Ajax\'s 1970s teams and Holland\'s 1974 World Cup side showed football had never seen anything like it.' },
      { q:'What is "Gegenpressing" and which manager brought it to global attention?', difficulty:3, a:3,
        opts:['A Swiss defensive system focusing on compact 4-4-2 blocks','A Brazilian ball-retention philosophy','An Italian man-marking system','An intense counter-pressing system — most famously by Jürgen Klopp at Dortmund and Liverpool'],
        exp:'Klopp described Gegenpressing as "the best playmaker in the world" — teams are most vulnerable immediately after winning possession.' },
      { q:'Why has South American football historically produced so many elite individual dribblers?', difficulty:4, a:2,
        opts:['South American pitches are smaller, forcing more 1v1 situations','The heat and altitude reduces team running, emphasising individual quality','The tradition of "futsal" develops close control and creativity from childhood — Brazilian and Argentine players grow up in environments rewarding improvisation','Genetic factors'],
        exp:'Futsal is central to the development of Messi, Ronaldinho, Neymar. The small court demands rapid decision-making and creative improvisation.' },
      { q:'What makes Japan\'s football development model distinctive?', difficulty:3, a:3,
        opts:['Japan bans foreign coaches','Japanese clubs must field at least 7 domestic players','Japan uses a points-based import system','Japan invested heavily in youth coaching education and technical standards from the 1990s, creating a homogeneous technical culture'],
        exp:'Japan\'s football federation built a coaching education system from scratch after the 1993 J-League launch. The 2022 World Cup wins against Germany and Spain showed the results.' },
      { q:'What is "Futsal" and why do football coaches consider it the best development tool?', difficulty:3, a:2,
        opts:['A beach football variant played on sand','A Brazilian training game using a weighted ball','A small-sided indoor game on a hard court — the compressed environment forces rapid decision-making, close control, 1v1 intensity and creative improvisation at far greater frequency than 11v11','A tactical game using cards to teach positional concepts'],
        exp:'In an 11v11 session, a player might touch the ball 30-40 times. In Futsal, 200+ touches. The skills transfer directly to the full game.' },
      { q:'What is the "pressing revolution" that swept European football from 2010-2020?', difficulty:4, a:0,
        opts:['A tactical shift where organised collective pressing became a primary weapon rather than a reaction — transforming how teams defend and rendering "deep block" football less effective at the highest level','A rule change allowing more physical defending','The introduction of high-intensity fitness testing at all elite clubs','A media campaign promoting pressing as entertainment'],
        exp:'The pressing revolution changed everything. Teams that previously sat back became vulnerable to organised high presses. By 2020, almost every elite team pressed with a system.' },
    ]
  },

  { id:'ss6', title:'The Mental Edge', emoji:'🧠',
    cat:'Superstar', xp:160, order:105,
    desc:'The psychological science separating good from great at the very top.',
    questions:[
      { q:'What is "choking" in sport psychology and what causes it?', difficulty:3, a:1,
        opts:['Physical cramping caused by dehydration','The breakdown of skilled performance under pressure — caused by "explicit monitoring" where the conscious mind over-analyses automatic skills','A tactical error where a team abandons their system','Excessive aggression leading to poor decision-making'],
        exp:'Choking happens when pressure causes a player to consciously think about skills they\'ve automated. A penalty taker who normally scores without thinking suddenly over-analyses.' },
      { q:'What is "deliberate practice" and how does it differ from regular training?', difficulty:3, a:0,
        opts:['Practice specifically designed to challenge the edge of current ability, with immediate feedback — fundamentally different from "repetition" which maintains existing skill rather than extending it','Any practice session with a specific tactical plan','Training conducted in match conditions','Practice sessions documented and reviewed with video analysis'],
        exp:'K Anders Ericsson\'s research showed that 10,000 hours of deliberate practice — not just any practice — underlies expert performance.' },
      { q:'What is "pre-performance routine" and why do elite athletes use it?', difficulty:3, a:3,
        opts:['A tactical briefing held 15 minutes before kick-off','The warm-up structure standardised by sports scientists','A dietary protocol consumed in the same order before every match','A consistent sequence of physical and mental actions performed before competition — creating familiarity and activating optimal arousal'],
        exp:'From Ronaldo\'s pre-kick run-up to Djokovic\'s ball-bouncing ritual, pre-performance routines are universal in elite sport.' },
      { q:'What is "resilience" in sport psychology and how is it trained?', difficulty:4, a:1,
        opts:['The ability to physically recover from injury faster','The capacity to positively adapt following adversity — trained by deliberately exposing athletes to manageable challenges, building their recovery from setback as a skill','Physical endurance capacity','Mental toughness defined as performing in the top 10% under pressure'],
        exp:'Resilience is trainable — elite programmes expose players to controlled adversity. A player who has been through managed failure is more resilient in genuine crisis.' },
      { q:'What is "process focus" vs "outcome focus" in elite performance psychology?', difficulty:3, a:0,
        opts:['Focusing on the controllable actions in the present moment rather than the result — process-focused athletes consistently perform better under pressure and recover better from setbacks','A coaching methodology prioritising tactical understanding','A recruitment philosophy focusing on how a player moves','A media training technique'],
        exp:'An outcome-focused player thinks "I need to score" — adding pressure they can\'t control. A process-focused player thinks about their technique — focusing only on what they can control.' },
      { q:'What is "flow state" in sport psychology?', difficulty:3, a:3,
        opts:['A recovery protocol involving cold water immersion','The psychological state of a team performing coordinated pressing','A nutrition strategy where carbohydrates are gradually consumed','A peak psychological state characterised by complete absorption in the task, loss of self-consciousness, and a feeling of effortlessness'],
        exp:'Csikszentmihalyi\'s "flow" is when challenge and skill are perfectly matched. Elite players describe moments where time slows, decisions happen automatically and performance exceeds their normal level.' },
      { q:'What is "ego depletion" and why does it matter in the final 15 minutes?', difficulty:4, a:2,
        opts:['Physical depletion causing aggressive behaviour late in games','Increased confidence late in a winning game leading to complacency','The psychological phenomenon where decision-making quality degrades after sustained cognitive effort — explaining why tactical mistakes and lapses in concentration cluster in the final 15 minutes','A coaching strategy depleting the opponent\'s ego'],
        exp:'The brain, like a muscle, tires. After 75 minutes of sustained tactical concentration, decision-making quality falls measurably. Elite teams specifically simplify instructions for the final quarter.' },
    ]
  },

];

var GOAT_CHAPTERS = [

  { id:'gt1', title:'The Greatest Ever', emoji:'🐐',
    cat:'GOAT', xp:220, order:200,
    desc:'The players who changed the game forever.',
    questions:[
      { q:'What made Johan Cruyff\'s influence on football uniquely lasting?', difficulty:4, a:0,
        opts:['He both played and coached at the highest level — his ideas as a player (Total Football) transformed into coaching philosophy which directly influenced Guardiola, who then transformed global football in the 2000s-2020s, creating a continuous lineage of tactical innovation','He scored more goals than any Dutch player','He was the first player sold for over £1 million','He won more Ballon d\'Or awards than any other Dutch player'],
        exp:'Cruyff\'s influence is arguably the longest-lasting in football history. His Total Football DNA flows through to the dominant tactical philosophy of the 2020s.' },
      { q:'What statistical anomaly defines Lionel Messi\'s 2011-12 La Liga season?', difficulty:4, a:3,
        opts:['He won all individual awards available that season','He scored in every match he appeared in throughout the calendar year','He created more chances than any player in history of any top European league','He scored 50 goals in a single La Liga season — a record that still stands — while also providing 29 assists, making him responsible for 79 goals in domestic league football alone'],
        exp:'50 goals in a single La Liga season remains untouched. Adding 29 assists, Messi was involved in 79 of Barcelona\'s goals that season.' },
      { q:'What specific physiological quality separated Cristiano Ronaldo from his generation?', difficulty:3, a:1,
        opts:['His natural sprinting speed was the highest ever recorded in professional football','His capacity to jump and hang in the air — studies showed his hang time matched professional basketball players, achieved through extraordinary vertical leap power developed through years of specific training','His VO2 max was the highest level ever recorded for an outfield footballer','His natural first touch was identified by scientists as exceptionally refined from birth'],
        exp:'Ronaldo\'s aerial ability is scientifically remarkable. His vertical leap and ability to time a run and hang at the top allowed him to consistently score goals that seem to defy physics.' },
      { q:'Why is Pelé\'s goal-scoring record disputed by modern analysts?', difficulty:3, a:2,
        opts:['Many of his goals were scored in training games','Several South American associations used different ball sizes','A significant number of his approximately 1,283 career goals were scored against unofficial opponents, semi-professional or amateur teams — making direct comparison to modern records difficult','Pelé\'s statistics were inflated by Brazilian media'],
        exp:'Pelé\'s 1,283 goal figure includes goals against widely varying quality. His official FIFA-recognised competitive goals are around 757 — still extraordinary.' },
      { q:'What was historically unique about Zinedine Zidane\'s performance in the 2002 Champions League final?', difficulty:4, a:0,
        opts:['He scored one of the most technically audacious goals in Champions League history — a left-footed volley from a cross that required timing and technique that coaches described as physically almost impossible to execute in a European Cup final','He was the first player to score from a free kick in a Champions League final','He played the final despite being officially suspended','He scored a hat-trick having not scored in any earlier round'],
        exp:'Zidane\'s volley in Hampden Park is widely considered the greatest goal in Champions League history. His natural foot was his right. The ball came from the left and he connected with the outside-in of his left foot with perfect timing.' },
      { q:'Why is Xavi Hernández\'s career statistically remarkable despite scoring relatively few goals?', difficulty:3, a:3,
        opts:['He appeared in more matches than any other La Liga player in history','He won more domestic league titles than any midfielder in history','He never received a red card throughout his entire professional career','Research identified him as having the highest pass completion rate, most touches per game and most distance covered without the ball of any midfielder in Champions League history — quantitatively demonstrating total game dominance without goals as the metric'],
        exp:'Xavi redefined the midfielder role analytically. Advanced metrics showed he covered exceptional distances off the ball, touched it more than any other outfield player consistently, and completed passes at percentages suggesting near-perfect decision-making.' },
    ]
  },

  { id:'gt2', title:'Ultimate Tactics', emoji:'♟️',
    cat:'GOAT', xp:220, order:201,
    desc:'The deepest tactical knowledge at the absolute top of the game.',
    questions:[
      { q:'What is "asymmetric pressing" and which manager perfected it?', difficulty:4, a:2,
        opts:['Pressing more intensely in the first half than second','Pressing with more players on the weak side to force play into a trap','A pressing system where different players press at different intensities — Jürgen Klopp perfected it by having the striker press to cut off the goalkeeper while midfielders covered specific passes, creating coordinated traps','A system where one side presses while the other drops'],
        exp:'Klopp\'s press was asymmetric in its design. Firmino pressed angled toward the side he wanted to force play — then the mid-press trap was set on that side. The asymmetry was the key.' },
      { q:'What is "positional superiority" and how does it differ from numerical superiority?', difficulty:4, a:0,
        opts:['Having fewer players in a zone but positioned so advantageously that each can cover multiple threats simultaneously — making a 2v3 effectively equal to a 3v3 through superior angles','Having more players in a zone than the opponent','Using set pieces to create 11v10 advantages','Winning more headers than the opponent'],
        exp:'Guardiola distinguishes between numerical, positional and qualitative superiority. Positional superiority means your players can act faster and access dangerous zones even if numbers are equal or inferior.' },
      { q:'What is "gegenpressing as attack trigger"?', difficulty:4, a:1,
        opts:['Using the press itself as an offensive move directly into goal','The specific principle that immediately after winning the ball back through gegenpressing, the team accelerates forward before the opponent can reorganise — the won ball becomes an instant attack trigger','A transition drill used in German academies','Pressing backward toward your own goal to lure opponents forward'],
        exp:'Klopp\'s key insight: it\'s not just about winning the ball back, it\'s where and when. Win it back in the opponent\'s half, and 3-4 players are already in attack positions. The press and the attack are one seamless movement.' },
      { q:'What is "winger inversion" and which manager popularised it tactically?', difficulty:3, a:2,
        opts:['Playing wingers who defend more than attack','A set piece routine where wingers swap sides immediately after a corner','The tactic of deploying naturally right-footed players on the left wing (and vice versa) — meaning they cut inside onto their stronger foot rather than crossing. Guardiola popularised it with Robben, Ribéry and later Salah and Mané at Liverpool under Klopp','A training method rotating wingers'],
        exp:'Inverted wingers now dominate the game. Salah on Liverpool\'s right cuts inside onto his left foot for shots or crosses. The tactic works because defenders expect wingers to go to the byline.' },
      { q:'What is the "false fullback" role developed by Guardiola at Bayern and Man City?', difficulty:4, a:0,
        opts:['A full-back (like Alaba or Cancelo) who tucks into central midfield when the team is in possession, effectively converting the team from 4-3-3 to 3-5-2 in possession — creating overloads centrally while inverted wingers provide width','A centre-back who plays in a full-back position','A specialist player who looks like a full-back but only fulfils an attacking role','A positional rotation system'],
        exp:'Cancelo, Walker and Alaba would tuck into central midfield — giving City a permanent 3-5-2 in possession. Defensively, the inverted wingers tracked back to maintain the back four shape.' },
      { q:'What does "pressing with the ball" mean and how did Guardiola\'s Barcelona pioneer it?', difficulty:4, a:3,
        opts:['Using long ball football to exploit space behind a high press','Coaching individual players to press harder when they have the ball','A physical training concept','Using possession itself as a form of pressing — by keeping the ball with precise, quick passing, Barcelona forced opponents to chase, exhausting their defensive organisation without giving them the ball to press back'],
        exp:'Possession as defence. By keeping the ball with rapid circulation, Barcelona\'s opponents spent 65 minutes per game chasing shadows. This was "pressing with the ball" — achieving the same effect as active pressing but using possession.' },
    ]
  },

  { id:'gt3', title:'History\'s Defining Moments', emoji:'📖',
    cat:'GOAT', xp:210, order:202,
    desc:'The matches, decisions and events that shaped the entire game.',
    questions:[
      { q:'What is the significance of the 1950 World Cup "Maracanazo"?', difficulty:4, a:1,
        opts:['Brazil\'s defeat of England which proved South American football had reached world class level','Uruguay\'s 2-1 defeat of Brazil in front of approximately 200,000 people at the Maracanã — so traumatic for Brazil it influenced their entire culture\'s relationship with football for decades, including their change from white to yellow shirts','Argentina\'s controversial exit which led to the creation of the Copa América format','The first World Cup match broadcast on international television'],
        exp:'The Maracanazo (the "Maracanã blow") was a cultural catastrophe for Brazil. They needed only a draw against Uruguay. Uruguay scored twice in the second half. Brazil specifically changed their white kit to yellow to create a new visual identity.' },
      { q:'Why is the 1992 formation of the Premier League considered a turning point for global football?', difficulty:3, a:2,
        opts:['It was the first league to introduce video assistant referees','It introduced wage caps that made English football financially sustainable','The Premier League\'s television deal with BSkyB, and subsequent broadcasting rights explosion, transformed English football from a declining sport into the most commercially powerful league in the world — directly attracting global talent','It was the first professional league to introduce a winter break'],
        exp:'The BSkyB deal of 1992 changed everything. Suddenly there was serious money — for stadiums, for wages, for infrastructure. Within 20 years, Premier League rights were being sold globally for billions.' },
      { q:'What was the "Hand of God" goal and why does it remain significant beyond its controversy?', difficulty:3, a:0,
        opts:['Maradona\'s 1986 World Cup quarter-final goal against England — scored with his hand, allowed to stand by the referee — happening in the context of the Falklands War between Argentina and England, making it simultaneously a sporting cheat and a deeply political moment','A 1974 West Germany goal against Holland scored by a player illegally using his hand','A 1966 World Cup goal controversially awarded to England','A Serie A goal from 1988 that led to VAR\'s introduction'],
        exp:'Maradona himself said "a little with the head of Maradona and a little with the hand of God." The political context made it more than a cheat. The same game produced Maradona\'s second goal — voted greatest of all time.' },
      { q:'What happened in the 1999 Champions League final that made it permanently iconic?', difficulty:3, a:1,
        opts:['It was the first match where both teams wore away kits by mistake','Manchester United scored twice in injury time (90+1 and 90+3) to beat Bayern Munich 2-1 having been 1-0 down and dominated for the entire match','It was abandoned due to crowd trouble and replayed 3 days later','Ferguson was sent to the stands at half-time'],
        exp:'The 1999 final is the greatest comeback story in Champions League history. Bayern Munich were 1-0 up and minutes from victory. Sheringham scored in the 91st minute. Solskjaer poked in the 93rd. The Bayern bench had already stood up to collect medals.' },
      { q:'Why is the "Miracle of Istanbul" (2005 Champions League final) significant?', difficulty:3, a:2,
        opts:['It was the first Champions League final broadcast in high definition globally','It was the most watched club match in history at the time','Liverpool were 3-0 down at half-time to AC Milan and equalised 3-3 within 15 minutes of the second half restart before winning on penalties — proving that collective belief could overcome seemingly impossible deficits','It introduced the post-match interview format now used at all major finals'],
        exp:'Istanbul defines football\'s capacity for the impossible. Three goals in six second-half minutes against the best team in the world when already 3-0 down.' },
      { q:'What was the significance of Germany\'s 7-1 defeat of Brazil at the 2014 World Cup?', difficulty:3, a:0,
        opts:['The largest margin of victory in any World Cup semi-final or final, occurring in Brazil\'s own country and demonstrating how far German football\'s decade-long development programme had advanced relative to Brazilian football\'s infrastructure problems','It caused a permanent rule change to protect heavily losing teams','It was the first time neither team had a shot on target in the second half','Germany deliberately won by a large margin to boost their goal difference'],
        exp:'The 7-1 was both a sporting demolition and a cultural moment. It reflected fundamental structural problems in Brazilian football versus German football\'s decade of systematic reform.' },
    ]
  },

  { id:'gt4', title:'The GOAT Final Challenge', emoji:'🏆',
    cat:'GOAT', xp:250, order:203,
    desc:'Only the absolute elite complete this. Every question at maximum difficulty.',
    questions:[
      { q:'What does the concept of "positional play vs transition football" reveal about the fundamental tension in elite football strategy?', difficulty:4, a:1,
        opts:['That attacking football is always superior to defensive football','The deepest strategic tension in football — possession-based positional play (Guardiola) argues that controlling the ball removes risk and creates opportunities; transition-based football (Mourinho, Simeone) argues that the moment of losing/winning possession creates the most dangerous opportunities. Both have won at the highest level. Neither is definitively superior.','That modern football requires all teams to play the same system','That high pressing always defeats low-block defending when quality is equal'],
        exp:'This tension defines football\'s greatest managers. Guardiola, Mourinho, Klopp, Simeone — all four approaches have won Champions Leagues. Football\'s beauty is that no single answer is correct.' },
      { q:'What does modern expected goals (xG) analysis reveal that contradicts conventional football wisdom?', difficulty:4, a:3,
        opts:['That technically superior teams always generate more xG','That goalkeeper quality is the single most important factor in determining league position','That Premier League matches are less competitive than Champions League matches based on xG distribution','That many "dominant" teams who won matches actually underperformed their xG — meaning football results contain far more randomness than traditional analysis acknowledged, and short-term results may not accurately reflect underlying quality'],
        exp:'xG revealed something uncomfortable: many celebrated tactical performances were partly luck. A team can create 2.5 xG and score 0; their opponent can create 0.4 xG and score 1. The result says one thing; the underlying performance says something completely different.' },
      { q:'What is the "talent paradox" in football development and why does it challenge traditional youth academies?', difficulty:4, a:0,
        opts:['Early-selected "talented" youth players are disproportionately born early in the selection year (relative age effect) — giving them physical maturity advantages at 10-16 that disappear by adulthood. Research shows up to 40% of elite academy players are born in the first quarter of the selection year, meaning academies may systematically select for biological maturity rather than football talent','Youth academies that invest most heavily always produce the most elite players','Players identified as talented at age 12 consistently reach elite levels at higher rates','Physical attributes at 14 are the most reliable predictor of professional success'],
        exp:'The relative age effect is one of football\'s most significant unaddressed biases. Academies consistently select the bigger, faster, more physically mature child. By 18-20, that advantage disappears — and the discarded late-developer may have been the more gifted player all along.' },
      { q:'What does analysis of Pep Guardiola\'s 20+ year coaching career reveal about tactical innovation and player recruitment?', difficulty:4, a:1,
        opts:['Guardiola always builds teams entirely from scratch refusing to adapt to available players','Guardiola consistently identifies positional profiles that his system requires and recruits specifically for them — but his greatest insight is that the same positional role can be performed by radically different player types if the underlying principles are right. He used Tevez, Lewandowski and Haaland all as "strikers" in very different ways while the positional structure remained constant.','Tactical systems are entirely determined by available players','Guardiola exclusively recruits from La Masia and equivalent academies'],
        exp:'Guardiola\'s genius isn\'t one system — it\'s principles. A false nine, a traditional centre-forward, a dropping striker — all have played successfully in his teams because the surrounding structure creates their role rather than vice versa.' },
      { q:'What is the "butterfly effect" in tactical evolution — how did one decision at a specific match change all of football?', difficulty:4, a:0,
        opts:['When Alf Ramsey removed wingers and played a "wingless" 4-4-2 at England\'s 1966 World Cup win — proving that width could be provided by overlapping full-backs and movement rather than dedicated wide players — triggering the global shift away from traditional wingers toward the more fluid wide systems that dominate today','When Brazil switched from 4-2-4 to 4-3-3 at the 1958 World Cup final','When Italy first used a libero at the 1966 World Cup quarter-final','When Ajax played the first flat defensive line in 1972'],
        exp:'Ramsey\'s "wingless wonders" at 1966 were considered revolutionary. Full-backs as attacking weapons, midfield overloads, fluid position interchanging — these ideas grew from that one decision.' },
      { q:'What is "tactical periodisation" (Vitor Frade\'s model) and why is it distinct from conventional sports science?', difficulty:4, a:1,
        opts:['That physical training and tactical training are separate and should never be combined','That football cannot be separated into components — all training must integrate physical, technical, tactical and psychological dimensions simultaneously, because the match is an integrated whole, not a sum of parts','That periodisation across a season is less important than daily intensity management','That goalkeepers require entirely separate periodisation'],
        exp:'Mourinho adopted Frade\'s model at Porto and it travelled with him. You cannot train physical fitness separately from tactical understanding — every training drill should create the exact physical-tactical demands of match situations.' },
    ]
  },

];

// Merge into ALL_CHAPTERS
if (typeof ALL_CHAPTERS !== 'undefined') {
  SUPERSTAR_CHAPTERS.forEach(function(ch) {
    if (!ALL_CHAPTERS.find(function(c) { return c.id === ch.id; })) {
      ALL_CHAPTERS.push(ch);
    }
  });
  GOAT_CHAPTERS.forEach(function(ch) {
    if (!ALL_CHAPTERS.find(function(c) { return c.id === ch.id; })) {
      ALL_CHAPTERS.push(ch);
    }
  });
  console.log('PitchIQ: Superstar + GOAT loaded —', ALL_CHAPTERS.length, 'total chapters');
}
