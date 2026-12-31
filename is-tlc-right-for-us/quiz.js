/* "Is TLC right for us?" quiz. Built by fit_quiz.py. Two parts in one file:
   1. FIT: questions, answers and results. No page code, so the form receiver can use the same words for the email
      (byte-for-byte copy at fb-forms/lib/fitquiz-engine.js; fit_quiz.py warns when the two differ).
   2. The page itself, which only runs in a browser.
   Every statement about TLC comes from FACTS.md or a preview page that cites it. Kinds of family: baby (on the way, under 1), child (1 to 5), school. */
(function () {
  var AGES = {
    expecting: { img: 'kid-baby.webp', kind: 'baby', label: 'On the way', page: 'programs/#infants', link: 'See the baby room' },
    infant: { img: 'kid-baby.webp', kind: 'baby', label: 'Under 1 year', page: 'programs/#infants', link: 'See the baby room' },
    toddler: { img: 'toddlers-class.jpg', kind: 'child', label: '1 year', page: 'programs/#toddlers', link: 'See the toddler rooms' },
    two: { img: 'kid-snack.webp', kind: 'child', label: '2 years', page: 'programs/#twos', link: 'See the twos' },
    three: { img: 'kid-coloring.webp', kind: 'child', label: '3 years', page: 'programs/#threes', link: 'See the threes' },
    prek: { img: 'writing.jpg', kind: 'child', label: '4 or 5, before kindergarten', page: 'programs/#pre-k', link: 'See Pre-K' },
    school: { img: 'kid-playground.webp', kind: 'school', label: 'In elementary school', page: 'programs/afterschool/', link: 'See afterschool care' }
  };

  // key = the label on the lead. Keep "tel", "phone", "cell", "name" and "email" out of keys: the receiver reads contact details by label.
  var QUESTIONS = [
    { id: 'age', key: 'Child\'s age', part: 'Your child', img: 'kid-pencil.webp', grid: true, q: 'Let’s start with your child. How old are they?', hint: 'More than one? Choose whoever would start first.',
      a: Object.keys(AGES).map(function (k) { return [k, AGES[k].label]; }) },
    { id: 'day', key: 'A good day', part: 'Your child', img: 'kid-pencil.webp', by: {
      baby: { q: 'Picture a good day for your baby. What matters most in it?', a: [['curious', 'Someone talking, singing and reading to them'], ['builder', 'Room to reach, roll and explore'], ['social', 'Smiling faces, and other babies nearby'], ['close', 'Being held by someone they know']] },
      child: { q: 'Think of a day when your child was really happy. What were they doing?', a: [['curious', 'Exploring, and wanting to know about everything'], ['builder', 'Building, pouring, figuring out how things work'], ['social', 'Playing and laughing with other children'], ['close', 'Staying near someone they trust']] },
      school: { q: 'Think of an afternoon that went well. What was your child doing?', a: [['curious', 'Sharing everything they learned that day'], ['builder', 'Making something, or taking it apart'], ['social', 'Playing with friends'], ['close', 'Slowing down with someone they trust']] } } },
    { id: 'balance', key: 'Learning and play', part: 'Learning', img: 'kid-coloring.webp', by: {
      baby: { q: 'As your child grows, what mix of learning and play feels right to you?', a: [['plan', 'A clear plan, with letters, sounds and early writing built in'], ['blend', 'A steady routine, with the learning tucked into play'], ['free', 'Mostly free play, with very little planned'], ['open', 'I’d like help thinking about what suits each age']] },
      school: { q: 'After a full school day, what feels right to you?', a: [['plan', 'Homework first, then play'], ['blend', 'A snack and a breather, then some of each'], ['free', 'Mostly free time, with very little planned'], ['open', 'I’d like help thinking about what suits their age']] } } },
    { id: 'carry', key: 'What you hope for', part: 'Learning', img: 'kid-coloring.webp', by: {
      baby: { q: 'When kindergarten comes, what do you most hope they’ll have?', a: [['reading', 'Confidence with reading and writing'], ['wonder', 'Curiosity, and a love of learning'], ['kind', 'Kindness, and knowing how to be a friend'], ['language', 'Ease with more than one language']] },
      school: { q: 'What would make their afternoons feel well spent?', a: [['reading', 'Homework done, or close to it'], ['wonder', 'Time for art, science and projects'], ['kind', 'Good friends and good company'], ['move', 'Plenty of time to move and play']] } } },
    { id: 'screens', key: 'Screens', part: 'Learning', img: 'kid-coloring.webp', by: {
      baby: { q: 'How do you feel about screens at school?', a: [['none', 'None at all, please'], ['little', 'A little, when there’s a good reason'], ['fine', 'It isn’t a big concern for us']] } } },
    { id: 'ease', key: 'What builds trust', part: 'Trust', img: 'teacher-group.jpg', by: {
      baby: { q: 'You’re apart for the day, and your child crosses your mind. What would put you most at ease?', a: [['see', 'Being able to look in and see them'], ['hear', 'Hearing from their teacher'], ['stay', 'Knowing their teachers, because they stay'], ['answer', 'Knowing that if I raise a concern, someone will look into it']] },
      school: { q: 'It’s three o’clock and you’re still busy. What would put you most at ease?', a: [['see', 'Knowing exactly where they are'], ['hear', 'Hearing from the person looking after them'], ['stay', 'Knowing who looks after them, by face'], ['answer', 'Knowing that if I raise a concern, someone will look into it']] } } },
    { id: 'week', key: 'When a week is hard', part: 'Trust', img: 'teacher-group.jpg', by: {
      baby: { q: 'Every child has a hard week now and then. When yours does, what would you want from their teachers?', a: [['plan', 'Let me know early, so we can agree on a plan together'], ['home', 'Share what works at school, and I’ll do the same at home'], ['listen', 'Hear me out first. I know my child’s story'], ['lead', 'Handle most of it at school, and keep me posted']] } } },
    { id: 'hours', key: 'Care you need', part: 'Your week', img: 'group-hug.jpg', by: {
      baby: { q: 'Last one. What kind of care does your week need?', a: [['full', 'Weekdays, somewhere between 6:30 AM and 6:30 PM'], ['some', 'A few days a week, or shorter days'], ['late', 'Regular evenings, weekends or overnights'], ['unsure', 'We’re still working that out']] },
      school: { q: 'Last one. What kind of care does your week need?', a: [['full', 'Weekdays after school, until 6:30 PM at the latest'], ['some', 'Just a few afternoons a week'], ['late', 'Regular evenings, weekends or overnights'], ['unsure', 'We’re still working that out']] } } }
  ];
  function kind(A) { return (AGES[A.age] || AGES.three).kind; }
  function ask(i, A) { var q = QUESTIONS[i], v = q.by ? q.by[kind(A)] || q.by.baby : q; return { id: q.id, key: q.key, part: q.part, img: q.img, grid: q.grid, q: v.q, hint: v.hint, a: v.a }; }
  function labelOf(i, A) { var f = ask(i, A).a.filter(function (o) { return o[0] === A[QUESTIONS[i].id]; })[0]; return f ? f[1] : ''; }
  function complete(A) { return QUESTIONS.every(function (q, i) { return labelOf(i, A); }); }

  var RESULTS = { strong: 'strong fit', talk: 'good fit with questions', after: 'afterschool fit', other: 'may not be a fit' };   // also the CRM tag
  function pick(m, k) { return m[k] || ''; }

  function evaluate(A) {
    if (!complete(A)) return null;
    var age = AGES[A.age], k = age.kind, school = k === 'school', baby = k === 'baby', under2 = baby || A.age === 'toddler';
    var pairs = [], flags = [], asks = [], late = A.hours === 'late', free = A.balance === 'free' && !under2 && !school;

    var intro = pick({
      baby: { curious: 'You want your baby’s day to be full of voices. TLC’s Bright Baby program is built on talking, singing, reading and signing with them.', builder: 'You want your baby to have room to explore. TLC’s baby rooms have space to sit, crawl and pull up, and there are buggy walks outside.',
        social: 'You want smiling faces around your baby. Warm, responsive care is at the center of TLC’s baby rooms, and so is social and emotional growth.', close: 'You want your baby held by someone they know. Cuddling and holding is a big part of every day in TLC’s baby rooms.' },
      child: { curious: 'Your child is happiest exploring. TLC’s teachers get children talking about what they see, hear, smell and touch, and treat mistakes as part of learning.', builder: 'Your child is happiest working out how things work. At TLC, children learn by doing, with planned play indoors and out.',
        social: 'Your child is happiest with other children. At TLC, learning to share and get along with friends is part of the plan.', close: 'Your child is happiest near someone they trust. Many of TLC’s teachers have been here for years, so there are familiar faces to come back to.' },
      school: { curious: 'Your child likes to share what they learned. Afternoons at TLC start with a snack and a moment to tell someone about the day.', builder: 'Your child likes to make things. Afternoons at TLC include art, crafts and science projects.',
        social: 'Your child is happiest with friends. Afternoons at TLC leave time for games, indoors and out.', close: 'Your child needs time to slow down. Afternoons at TLC start with a snack and a quiet space before the games begin.' }
    }[k], A.day);

    var growth = { expecting: 'The baby rooms are full of talking, singing and signing. Phonics begins in the twos.', infant: 'The baby rooms are full of talking, singing and signing. Phonics begins in the twos.', toddler: 'For toddlers that means songs, rhymes, problem-solving and art. Phonics begins in the twos.',
      two: 'Phonics begins in the twos, next to stories, songs and early numbers.', three: 'In the threes, children trace and form letters and start early writing.', prek: 'In Pre-K, children begin to read words and work with simple addition and subtraction.' }[A.age];
    // balance
    if (A.balance === 'free') {
      if (school) flags.push(['You’d like mostly free time.', 'TLC’s afternoons have a shape to them: snack, homework in a quiet space, then games and projects. If homework should wait until home, talk that through first.']);
      else if (under2) flags.push(['You’d like mostly free play.', 'The youngest rooms are gentle, with plenty of play. From age two, the day has more structure and learning follows a plan. Ask to see an older room too, so you know what you’d be growing into.']);
    } else pairs.push(school ? pick({
      plan: ['You’d like homework first, then play.', 'Children get a healthy snack, then start homework in a quiet space with a teacher who can help. Games and projects come after.', 'programs/afterschool/', 'See an afternoon'],
      blend: ['You’d like a breather, then some of each.', 'The afternoon starts with a snack. Then there’s a quiet space for homework, and time for games, art and projects.', 'programs/afterschool/', 'See an afternoon'],
      open: ['You’d like help thinking about what suits their age.', 'Tell us how your child tends to feel after school. We’ll show you how an afternoon usually runs and where there’s room to adjust.', 'programs/afterschool/', 'See an afternoon'] }, A.balance) : pick({
      plan: ['You’d like a clear plan.', 'TLC is an early childhood development center with a plan behind the day' + (baby ? ' that starts gently. ' : '. Limits and expectations are clear, so children know what comes next. ') + growth, age.page, age.link],
      blend: ['You’d like learning tucked into play.', 'TLC plans time for indoor and outdoor play, because that’s where children try out ideas, build vocabulary and learn to get along. The routine around it stays steady.', 'curriculum/', 'See how we teach'],
      open: ['You’d like help thinking about what suits each age.', 'In short: gentle at first, with more structure every year, and play all the way through. ' + growth, 'curriculum/', 'See how it grows'] }, A.balance));
    // hopes
    pairs.push(pick({
      reading: school ? ['You’d like homework done, or close to it.', 'A teacher is there to help while they work. We’ve even studied for a spelling test or two.', 'programs/afterschool/', 'How homework works'] : ['You hope they’ll be confident readers and writers.', 'Phonics starts in the twos and letter formation in the threes. By Pre-K, children begin to read words.', 'curriculum/', 'See the curriculum'],
      wonder: school ? ['You’d like time for art, science and projects.', 'Arts and crafts, science projects and computer activities are all part of the afternoon.', 'programs/afterschool/', 'See an afternoon'] : ['You hope they’ll stay curious.', 'TLC’s stated mission is a lifelong love of learning. Children learn by doing, with art, stories and early science and math.', 'curriculum/', 'See the curriculum'],
      kind: school ? ['You’d like good company for them.', 'Children play together indoors and out, with art and games to share.', 'programs/afterschool/', 'See an afternoon'] : ['You hope they’ll know how to be a friend.', 'Teachers model the behavior they hope to see. Sharing and character development are part of the program from the twos.', 'programs/#twos', 'See how it starts'],
      language: ['You hope they’ll be at ease in more than one language.', 'Signing starts in the baby room, and Spanish classes come in the threes and Pre-K. Preschool alone may not make a child fluent, but it trains the ear. Whatever you speak at home, keep speaking it.', 'programs/signing-and-spanish/', 'See Spanish and signing'],
      move: ['You’d like them to move.', 'Afternoons include games indoors and out. In June and July, Camp TLC adds splash days and field trips.', 'programs/camp-tlc/', 'See Camp TLC'] }, A.carry));
    // trust
    var who = { expecting: 'In the baby room, Ms. Kaylee has been at TLC since 2021. Ask to meet the rest of the baby team on your tour.', infant: 'In the baby room, Ms. Kaylee has been at TLC since 2021. Ask to meet the rest of the baby team on your tour.', toddler: 'With the toddlers, Ms. Aya has been at TLC since 2003 and Ms. Anila since 2013.', two: 'In the twos, Ms. Anita has been at TLC since 2003 and Ms. Lilly since 2015.',
      three: 'In the threes, Ms. Melba has been at TLC since 2018 and teaching since 1995.', prek: 'In Pre-K, Ms. Sharon has been at TLC since 2008. Both Pre-K teachers have taught since 1997.', school: 'Ms. Astrid leads afterschool care and has been at TLC since 2023. Our director has led the school since 2019.' }[A.age];
    pairs.push(pick({
      see: school ? ['You want to know exactly where they are.', 'TLC’s own buses pick children up from elementary school, and attendance is kept in Procare, our parent app.', 'programs/afterschool/', 'See how pickup works'] : ['You’d like to look in and see them.', 'For a small added fee, you can see your child’s classroom and playground on your phone. There’s no sound, and families see only their own child’s age group.', 'watch-me-grow/', 'See what you’d see'],
      hear: ['You’d like to hear from their teacher.', 'Messages, attendance and updates come through Procare, our parent app. Real people answer the front desk too.', 'parent-perks/', 'See how we keep in touch'],
      stay: ['You’d like to know the people.', who, 'teachers/', 'Meet the teachers'],
      answer: ['You want a concern taken seriously.', 'If something worries you, bring it to us. Our director can review the classroom footage with sound and talk you through what happened.', school ? 'parent-perks/' : 'watch-me-grow/', 'See how that works'] }, A.ease));
    // screens
    if (A.screens === 'none' && !under2) flags.push(['You’d prefer no screens at all.', school ? 'Afterschool can include computer activities. Ask how much, and what your child could do instead.' : 'Children here have a short ABCmouse session at a real keyboard, usually 15 to 20 minutes a week. Ask whether your child could sit it out.']);
    else if (A.screens === 'none') pairs.push(['You’d prefer no screens.', 'Children under two don’t have any here. From age two there’s a short ABCmouse session, usually 15 to 20 minutes a week, so ask about that before the move up.', 'programs/abcmouse/', 'See how we use it']);
    else if (A.screens === 'little') pairs.push(['A little screen time is fine, with a reason.', school ? 'Afternoons can include computer activities, next to games, art and homework. At summer camp, devices stay put away.' : 'From age two, it’s usually 15 to 20 minutes a week of ABCmouse, at a real keyboard. The rest is people, books, art and play.', school ? 'programs/afterschool/' : 'programs/abcmouse/', school ? 'See an afternoon' : 'See how we use it']);
    // partnership
    if (A.week === 'lead') flags.push(['You’d like school to handle the hard weeks.', 'We understand full days. TLC does its best work when home and school stay in the conversation, even if that’s a short call and using the same words at home. Ask what that would look like for you.']);
    else pairs.push(pick({
      plan: ['You’d like to plan together when things are hard.', 'So would we. An early conversation and one shared plan is how TLC likes to work with families.', 'teachers/', 'Meet the teachers'],
      home: ['You’d carry what works into your home.', 'It often helps a child to hear the same thing in both places. Their teachers will be glad of it.', 'teachers/', 'Meet the teachers'],
      listen: ['You’d like to be heard first.', 'You know your child’s story. Share it early, on your tour if you like, and it will help their teachers from day one.', 'teachers/', 'Meet the teachers'] }, A.week));
    // hours
    var meals = school ? 'Afternoons include a healthy snack.' : baby ? (A.age === 'expecting' ? 'Babies can start from six weeks, and diapers' : 'Diapers') + ' and wipes are included.' : 'Breakfast, lunch and two snacks are included' + (under2 ? ', and so are diapers and wipes.' : A.age === 'two' ? ', and so are pull-ups for potty training.' : ', so there’s no lunch to pack.');
    if (A.hours === 'some') flags.push([school ? 'You need a few afternoons a week.' : 'You need a few days, or shorter days.', 'We don’t publish a part-time schedule, so please ask what’s open for your child’s age before you plan around it.']);
    else if (!late) pairs.push([A.hours === 'full' ? 'Your week runs on weekdays.' : 'Your week is still taking shape.', 'TLC is open Monday to Friday, 6:30 AM to 6:30 PM. ' + meals + ' If you work in Legacy Park, ask about the employee rate.', school ? 'programs/afterschool/' : 'families/', school ? 'See afterschool care' : 'See what’s included']);

    var result = late || free ? 'other' : school ? 'after' : flags.length ? 'talk' : 'strong';
    // questions for the tour: what needs a straight answer first, then what matters most to this family
    if (A.screens === 'none' && !under2) asks.push(school ? 'How much computer time is there in an afternoon, and can my child do something else?' : 'Could my child skip the ABCmouse session, and what would they do instead?');
    if (A.hours === 'some') asks.push(school ? 'Can we book only certain afternoons?' : 'Is there a part-time place for my child’s age, and how does tuition work?');
    if (A.balance === 'free') asks.push(school ? 'How much of the afternoon is free time?' : 'How much of the morning do children choose for themselves in the older rooms?');
    if (A.week === 'lead') asks.push('When a child is having a hard time, what do you need from us at home?');
    if (school) asks.push('Do your buses pick up from our elementary school?');
    if (A.age === 'expecting') asks.push('When should we save a place, and what happens if our date moves?');
    asks.push(pick({ see: school ? 'How do you check that every child got on the bus?' : 'Which cameras would I be able to see, and what does access cost?', hear: 'What would a normal week of messages from their teacher look like?', stay: 'Who would be with my child most of the day, and how long have they been here?', answer: 'If I raised a concern on a Tuesday, what would happen by Friday?' }, A.ease));
    asks.push(pick({ reading: school ? 'Who helps with homework, and how do we hear how it went?' : baby ? 'What does early language look like in the baby room?' : 'Can you show me how phonics looks at the start of the year, and at the end?', wonder: school ? 'What have the children made lately?' : 'What has this class made or wondered about this week?', kind: school ? 'Which ages spend the afternoon together?' : 'What do teachers do when two children want the same toy?',
      language: 'How often does each class have Spanish, and how much signing would I see?', move: 'How much outdoor time do they get on a normal afternoon?' }, A.carry));
    asks.push(baby ? 'How would you follow our baby’s own rhythm for feeding and sleep?' : school ? 'How do school breaks and early-release days work?' : A.age === 'prek' ? 'How will I know my child is ready for kindergarten?' : 'How do you help a child settle in the first weeks?');
    asks = asks.slice(0, 3);

    var title, lead, n = flags.length, look = null;
    if (result === 'strong') { title = ['TLC sounds like', 'a good match.']; lead = 'What you’re looking for lines up with how TLC works. A visit is still the best way to be sure.'; }
    if (result === 'talk') { title = ['TLC could suit you well.', 'Let’s talk first.']; lead = 'Much of what you want is here. ' + (n === 1 ? 'One thing deserves' : ['', '', 'Two', 'Three', 'Four'][n] + ' things deserve') + ' a straight conversation before you decide.'; }
    if (result === 'after') { title = ['TLC could be a good place', 'after school.']; lead = 'A ride from school, a snack, help with homework and time to play.' + (n ? ' There’s something to talk through first, though.' : ' Here’s how that lines up with what you told us.'); }
    if (result === 'other') {
      title = ['TLC may not be', 'the best fit.'];
      lead = (free ? 'You’d like your child’s day to be mostly free play. TLC is an early childhood development center with a structured day. Play is a big part of it, but there’s a plan behind it. ' : '') + (late ? (free ? 'You also need' : 'You need') + ' regular care outside weekday hours. TLC is open Monday to Friday, 6:30 AM to 6:30 PM, and closed on weekends. ' : '') + 'We’d rather say so now than after a tour.';
      look = { items: [], asks: [] };
      if (late) { look.items.push(['Licensed care with extended hours', 'Some centers and licensed homes offer evenings, weekends or overnights. Ask for the hours in writing.'], ['A school plus a sitter', 'Some families pair a weekday school with one trusted person for the late shifts. If that could work for you, TLC is worth another look.']); look.asks.push('Who is with the children after 6:30 PM, and is it the same person each time?', 'What do evenings look like, from dinner to bedtime?'); }
      if (free) { look.items.push(['Child-led and play-based schools', 'Try searching for “play-based,” “Reggio-inspired” or “nature preschool.” Montessori is worth a visit too: children choose their work in a carefully prepared room.']); look.asks.push('How much of the morning do children choose for themselves?', 'What does the teacher do while children play?'); }
      look.items.push(['The inspection record', 'Texas publishes inspection results for licensed child care. Read them for any school you’re considering, including ours.', 'https://childcare.hhs.texas.gov/Public/ChildCareSearch', 'Search state records']);
      look.asks.push('How long have the teachers been here?'); look.asks = look.asks.slice(0, 3);
      pairs = pairs.slice(0, 3);
    }
    var links = [[age.page, age.link], ['teachers/', 'Meet the teachers'], ['parent-perks/', 'Parent perks'], ['calendar/', 'Program calendar']];
    return { id: result, tag: RESULTS[result], title: title, lead: lead, intro: intro, pairs: pairs, flags: flags, asks: asks, look: look, links: links, img: age.img };
  }
  // From the labels on a submitted lead back to answers. Anything that isn't one of our own answers returns null.
  function fromFields(f) {
    var A = {}; for (var i = 0; i < QUESTIONS.length; i++) { var v = f[QUESTIONS[i].key], m = ask(i, A).a.filter(function (o) { return o[1] === v; })[0]; if (!m) return null; A[QUESTIONS[i].id] = m[0]; }
    return A;
  }
  var FIT = { AGES: AGES, QUESTIONS: QUESTIONS, RESULTS: RESULTS, ask: ask, labelOf: labelOf, complete: complete, evaluate: evaluate, fromFields: fromFields };
  if (typeof module !== 'undefined' && module.exports) module.exports = FIT;
  if (typeof document === 'undefined') return;

  /* ---------- the page ---------- */
  var $ = function (i) { return document.getElementById(i); }, root = $('quiz'); if (!root) return;
  var base = root.dataset.base, N = QUESTIONS.length, A = {}, at = -1, busy = false, KEY = 'tlc-fit';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { A = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) {}
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {} }
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function go(n) { history.pushState({ fit: n }, ''); show(n); }
  function href(p) { return /^https?:/.test(p) ? p : base + p; }
  function link(p, t, c) { var a = el('a', c, t); a.href = href(p); if (/^https?:/.test(p)) { a.target = '_blank'; a.rel = 'noopener'; } return a; }

  function show(n, quiet) {
    if (n >= N && !complete(A)) n = 0;
    at = n; busy = false;
    document.body.classList.toggle('qz-on', n >= 0); document.querySelector('.site-h').classList.toggle('light', n >= 0);
    $('qz-ask').hidden = n < 0 || n >= N; $('qz-result').hidden = n < N;
    if (n < 0) { scrollTo(0, 0); return; }
    if (n >= N) result(); else question(n);
    scrollTo({ top: 0, behavior: 'instant' });
    if (!quiet) (n >= N ? $('qz-title') : $('qz-q')).focus({ preventScroll: true });
  }
  function question(n) {
    var q = ask(n, A), box = $('qz-opts'), now = labelOf(n, A) ? A[q.id] : null;
    $('qz-part').textContent = q.part; $('qz-count').textContent = 'Question ' + (n + 1) + ' of ' + N; $('qz-fill').style.width = ((n + 1) / N * 100) + '%';
    document.querySelectorAll('[data-qz-img]').forEach(function (i) { i.hidden = i.dataset.qzImg !== q.img; });
    $('qz-q').textContent = q.q; $('qz-hint').textContent = q.hint || ''; $('qz-hint').hidden = !q.hint;
    box.className = 'qz-opts' + (q.grid ? ' two' : ''); box.textContent = '';
    q.a.forEach(function (o) {
      var b = el('button', 'qz-o', o[1]); b.type = 'button'; b.setAttribute('aria-pressed', o[0] === now);
      b.addEventListener('click', function () {
        if (busy) return; busy = true;
        if (q.id === 'age' && A.age && AGES[A.age].kind !== AGES[o[0]].kind) A = {};   // different questions from here on
        A[q.id] = o[0]; save(); [].forEach.call(box.children, function (x) { x.setAttribute('aria-pressed', x === b); });
        setTimeout(function () { if (at === n) go(n + 1); }, calm ? 0 : 260);
      });
      box.appendChild(b);
    });
    $('qz-next').hidden = !now; $('qz-next').firstChild.textContent = n === N - 1 ? 'See my result ' : 'Keep this answer ';
    var card = $('qz-ask'); if (!calm) { card.classList.remove('qz-in'); void card.offsetWidth; card.classList.add('qz-in'); }
  }
  function list(id, rows, make) { var b = $(id); b.textContent = ''; rows.forEach(function (r) { b.appendChild(make(r)); }); }
  function result() {
    var R = evaluate(A), other = R.id === 'other', h = $('qz-title');
    h.textContent = R.title[0] + ' '; h.appendChild(el('em', '', R.title[1])); $('qz-lead').textContent = R.lead; $('qz-intro').textContent = R.intro;
    var ph = $('qz-ph'); ph.src = base + 'img/' + R.img; ph.className = /webp$/.test(R.img) ? 'st' : 'ph';
    $('qz-look').hidden = !other; $('qz-flags').hidden = other || !R.flags.length;
    if (other) { list('qz-look-l', R.look.items, function (r) { var d = el('div', 'qz-card look'); d.appendChild(el('h3', '', r[0])); d.appendChild(el('p', '', r[1])); if (r[2]) d.appendChild(link(r[2], r[3], 'link')); return d; }); list('qz-look-q', R.look.asks, function (t) { return el('li', '', t); }); }
    $('qz-pairs-h').textContent = other ? 'If you’re still curious about TLC' : 'What you told us, and what that looks like at TLC';
    list('qz-flags-l', R.flags, function (f) { var d = el('div', 'qz-flag'); d.appendChild(el('h3', '', f[0])); d.appendChild(el('p', '', f[1])); return d; });
    list('qz-pairs', R.pairs, function (p) { var d = el('div', 'qz-card'); d.appendChild(el('span', 'qz-you', 'You told us')); d.appendChild(el('h3', '', p[0])); d.appendChild(el('p', '', p[1])); d.appendChild(link(p[2], p[3], 'link')); return d; });
    $('qz-asks').hidden = other; list('qz-asks-l', R.asks, function (t) { return el('li', '', t); });
    $('qz-tour-h').hidden = !other; $('qz-tour-p').textContent = other ? 'Plans change, and eight questions only tell us so much. If you’d like to see TLC for yourself, come and look around.' : 'Tours are one-on-one, so bring every question you have. A visit will tell you more than any quiz.';
    list('qz-links', R.links, function (l) { return link(l[0], l[1]); });
    // the lead: every answer in plain words, plus the result. Hidden ticked boxes are how fb-forms.js picks them up.
    var F = $('qz-form'), fd = $('qz-data'); if (!fd) return; fd.textContent = '';
    QUESTIONS.map(function (q, i) { return [q.key, labelOf(i, A)]; }).concat([['Result', R.tag]]).forEach(function (r) { var c = el('input'); c.type = 'checkbox'; c.checked = true; c.hidden = true; c.setAttribute('data-name', r[0]); c.value = r[1]; fd.appendChild(c); });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-qz]'); if (!t) return; var d = t.dataset.qz;
    if (d === 'start') go(0);
    if (d === 'next') go(at + 1);
    if (d === 'back') go(at > 0 ? at - 1 : -1);
    if (d === 'review') go(0);
    if (d === 'over') { A = {}; save(); if (!$('qz-data')) { form.innerHTML = blank; watch(); } go(0); }
  });
  addEventListener('popstate', function (e) { show(e.state && e.state.fit != null ? e.state.fit : -1); });
  var form = $('qz-form'), blank = form.innerHTML;
  function watch() {
    new MutationObserver(function (m, ob) {
      if (!form.querySelector('.fb-form-thanks')) return; ob.disconnect();
      form.textContent = ''; var d = el('div', 'fb-form-thanks qz-sent'); d.tabIndex = -1; d.appendChild(el('h3', '', 'On its way.')); d.appendChild(el('p', '', 'Look for an email from TLC Schools in the next few minutes. If it isn’t there, check your spam folder.')); form.appendChild(d); d.focus({ preventScroll: true });
    }).observe(form, { childList: true, subtree: true });
  }
  watch();
  if (history.state && history.state.fit != null && history.state.fit >= 0) show(history.state.fit, true);   // back from a page they opened from their result
})();
