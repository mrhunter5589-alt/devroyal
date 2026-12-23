
(function(){
  "use strict";

  /* Mobile menu */
  var menuBtn=document.getElementById('menuBtn'), navLinks=document.getElementById('navLinks');
  menuBtn.addEventListener('click',function(){
    var open=navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded',open?'true':'false');
    menuBtn.textContent=open?'✕':'☰';
  });
  navLinks.addEventListener('click',function(e){
    if(e.target.tagName==='A'){navLinks.classList.remove('open');menuBtn.textContent='☰';menuBtn.setAttribute('aria-expanded','false');}
  });

  /* ---------- Learning path data ---------- */
  var WEB_STAGES=[
    {title:"HTML Foundations",sub:"How the web works + your first pages",weeks:"Week 1–2",
     desc:"Understand what actually happens when you open a website, then write real HTML: headings, paragraphs, links, images, lists and forms — with correct, semantic structure from day one.",
     outcome:"You can build a complete, well-structured web page from a blank file.",
     lessons:["How the web works","Tags, elements & attributes","Headings, text & links","Images, lists & tables","Forms & inputs","Semantic page structure"],
     project:"Personal profile page",projectNote:"A one-page site about you: photo, about section, skills list and a contact form."},
    {title:"CSS & Layout",sub:"Colour, spacing, Flexbox and Grid",weeks:"Week 3–4",
     desc:"Turn plain pages into designed ones. Learn selectors, the box model, typography and colour, then master the two layout systems every developer uses daily: Flexbox and Grid.",
     outcome:"You can style any page and lay out cards, navbars and sections with confidence.",
     lessons:["Selectors & the cascade","The box model","Colour & typography","Flexbox layouts","CSS Grid layouts","Buttons, cards & navbars"],
     project:"Restaurant landing page",projectNote:"A polished landing page with hero, menu cards and a booking section."},
    {title:"Responsive Design",sub:"Pages that work on every screen",weeks:"Week 5",
     desc:"Most visitors arrive on a phone. Learn mobile-first thinking, media queries, flexible images and the design basics that make a site feel professional on any device.",
     outcome:"Your pages look right on phones, tablets and desktops — no sideways scrolling, ever.",
     lessons:["Mobile-first thinking","Media queries","Fluid type & spacing","Responsive images","Design basics: hierarchy"],
     project:"Responsive portfolio v1",projectNote:"Rebuild your profile page so it adapts beautifully to every screen size."},
    {title:"JavaScript Basics",sub:"Make pages think and respond",weeks:"Week 6–8",
     desc:"Your first programming language, taught gently: variables, conditions, loops, functions, arrays and objects — always tied to things you can see on the page.",
     outcome:"You can write small programs that calculate, decide and repeat — the core of all coding.",
     lessons:["Variables & data types","Conditions & logic","Loops","Functions","Arrays & objects","Debugging with the console"],
     project:"Tip & bill calculator",projectNote:"A working calculator app that splits a bill between friends."},
    {title:"Interactive Web Apps",sub:"DOM, events and real data",weeks:"Week 9–10",
     desc:"Connect JavaScript to the page itself: respond to clicks and typing, update content live, save data in the browser and fetch real information from public APIs.",
     outcome:"You can build interactive apps that react to users and display live data.",
     lessons:["Selecting & changing elements","Events: click, input, submit","Forms with validation","Local storage basics","Fetching API data","Showing loading & error states"],
     project:"To-do app + weather widget",projectNote:"A task manager that remembers your list, plus live weather from an API."},
    {title:"Git, Deploy & Portfolio",sub:"Ship it and show it",weeks:"Week 11–12",
     desc:"Learn the professional workflow: save versions with Git, publish your sites to the real internet, and assemble a portfolio that proves what you can do.",
     outcome:"Your work is live on the internet and ready to show employers or clients.",
     lessons:["Git basics: commit & history","GitHub & sharing code","Deploying a live site","Writing a project README","Portfolio structure","Your next steps after the path"],
     project:"Live portfolio website",projectNote:"Your final site: about you, all five projects, and a contact section — published live."}
  ];

  var stageList=document.getElementById('stageList'), detail=document.getElementById('stageDetail');
  var stages=WEB_STAGES, selectedStage=0;

  function stageOffset(i){
    var n=0; for(var k=0;k<i;k++) n+=stages[k].lessons.length; return n;
  }
  function renderDetail(i){
    var s=stages[i], off=stageOffset(i);
    var lessons=s.lessons.map(function(l,j){
      return '<li><button type="button" data-open-lesson="'+(off+j)+'">'+l+'</button></li>';
    }).join('');
    detail.innerHTML=
      '<span class="tag">Stage '+(i+1)+' of '+stages.length+' · '+s.weeks+'</span>'+
      '<h3>'+s.title+'</h3><p>'+s.desc+'</p>'+
      '<div class="outcome"><b>After this stage</b>'+s.outcome+'</div>'+
      '<ul class="lessons">'+lessons+'</ul>'+
      '<div class="project-line"><span class="pico">P'+(i+1)+'</span><div>'+
      '<small>Stage project</small><h4>'+s.project+'</h4>'+
      '<p style="color:var(--muted);font-weight:500;font-size:.93rem">'+s.projectNote+'</p></div></div>';
  }

  function buildStageList(){
    stageList.innerHTML='';
    stages.forEach(function(s,i){
      var b=document.createElement('button');
      b.type='button'; b.className='stage-btn'; b.setAttribute('role','tab');
      b.setAttribute('aria-selected', i===selectedStage?'true':'false');
      b.innerHTML='<span class="stage-num">'+(i+1)+'</span><span><h3>'+s.title+'</h3><small>'+s.sub+'</small></span><span class="stage-weeks">'+s.weeks+'</span>';
      b.addEventListener('click',function(){
        selectedStage=i;
        stageList.querySelectorAll('.stage-btn').forEach(function(x){x.setAttribute('aria-selected','false');});
        b.setAttribute('aria-selected','true');
        renderDetail(i); saveProgress();
      });
      stageList.appendChild(b);
    });
    renderDetail(selectedStage);
  }
  buildStageList();

  /* ---------- Code playground ---------- */
  var editor=document.getElementById('editor'), preview=document.getElementById('preview');
  var starter=editor.value;
  function run(){
    var doc=new DOMParser().parseFromString(editor.value,'text/html');
    doc.querySelectorAll('script,iframe,object,embed,link,meta,form,base').forEach(function(el){el.remove();});
    doc.body.querySelectorAll('*').forEach(function(el){
      Array.prototype.slice.call(el.attributes).forEach(function(attr){
        if(/^on/i.test(attr.name)||/^(href|src)$/i.test(attr.name)&&/^\s*javascript:/i.test(attr.value)) el.removeAttribute(attr.name);
      });
    });
    preview.innerHTML=doc.body.innerHTML;
  }
  document.getElementById('runBtn').addEventListener('click',run);
  document.getElementById('resetBtn').addEventListener('click',function(){editor.value=starter;run();});
  run();

  /* ---------- Quiz ---------- */
  var quiz=[
    {q:"Which tag creates the biggest heading?",opts:["<head>","<h1>","<heading>"],answer:1,
     why:"Correct — <h1> is the main heading of a page. There should be only one per page."},
    {q:"What does HTML give a web page?",opts:["Structure","Colour","Animation"],answer:0,
     why:"Correct — HTML is structure. Colour and layout come from CSS, in Stage 2."},
    {q:"Which tag creates a link?",opts:["<link>","<url>","<a>"],answer:2,
     why:"Correct — <a href=\"...\"> creates a clickable link. The href holds the address."}
  ];
  var quizBox=document.getElementById('quizBox'), quizScore=document.getElementById('quizScore');
  var answered={};
  quiz.forEach(function(item,qi){
    var wrap=document.createElement('div'); wrap.className='q';
    var opts=item.opts.map(function(o,oi){
      return '<button type="button" class="opt" data-q="'+qi+'" data-o="'+oi+'">'+o.replace(/</g,'&lt;')+'</button>';
    }).join('');
    wrap.innerHTML='<h4><span class="mono">Q'+(qi+1)+'.</span> '+item.q+'</h4><div class="opts">'+opts+'</div><p class="q-feedback" id="fb'+qi+'"></p>';
    quizBox.appendChild(wrap);
  });
  quizBox.addEventListener('click',function(e){
    var btn=e.target.closest('.opt'); if(!btn) return;
    var qi=+btn.dataset.q, oi=+btn.dataset.o, item=quiz[qi];
    var fb=document.getElementById('fb'+qi);
    btn.parentElement.querySelectorAll('.opt').forEach(function(x){x.classList.remove('correct','wrong');});
    if(oi===item.answer){
      btn.classList.add('correct'); fb.textContent='✓ '+item.why; answered[qi]=true;
    }else{
      btn.classList.add('wrong'); fb.textContent='✕ Not quite — try another answer.'; answered[qi]=false;
    }
    fb.classList.add('show');
    var done=Object.keys(answered).filter(function(k){return answered[k];}).length;
    quizScore.textContent = done===quiz.length
      ? '🎉 3 / 3 — Stage 1, Lesson 1 complete. Next step: links and images.'
      : 'Score: '+done+' / '+quiz.length;
    saveProgress();
  });

  /* ---------- Lesson library: all 35 lessons ---------- */
  var WEB_LESSONS=[
  /* Stage 1 · HTML Foundations */
  {s:0,t:"How the web works",m:20,i:"When you type an address and press Enter, your browser asks another computer — a server — for files. The server sends back HTML, CSS and JavaScript, and your browser draws the page from them. A website is simply files, delivered on request.",p:["The browser is the program that requests, receives and draws pages","HTML gives structure, CSS gives style, JavaScript gives behaviour","Every address (URL) points to a file on a server"],c:`https://devroyal.learn/lessons
|_____| |______________| |_____|
protocol      domain       path

index.html  -> structure
style.css   -> colours & layout
app.js      -> behaviour`,task:"Open any website, then look at its address. Write down the protocol, the domain and the path you can see.",q:"What does the browser do with the files a server sends?",o:["Stores them forever","Draws the page from them","Sends them to other users"],a:1,why:"The browser reads HTML, CSS and JavaScript and draws the page you see."},
  {s:0,t:"Tags, elements & attributes",m:25,i:"HTML is built from elements. Most elements have an opening tag, content, and a closing tag. Attributes sit inside the opening tag and add extra information, like where a link goes. Elements can nest inside other elements, like boxes in boxes.",p:["Opening tag `<p>`, content, closing tag `</p>`","Attributes are written as `name='value'` inside the opening tag","A few elements, like `<img>` and `<br>`, have no closing tag"],c:`<p class='intro'>Welcome to my page.</p>

<a href='https://example.com'>Visit example</a>

<img src='cat.jpg' alt='A sleeping cat'>`,task:"Write a paragraph with a class, and a link with an href. Then nest a strong element inside the paragraph.",q:"Where do attributes belong?",o:["In the closing tag","In the opening tag","After the element"],a:1,why:"Attributes always sit inside the opening tag, before the closing angle bracket."},
  {s:0,t:"Headings, text & links",m:25,i:"Headings organise your page like chapters in a book: one `<h1>` for the main title, then `<h2>` and `<h3>` for sections. Paragraphs hold normal text, and links connect pages together — links are what make the web a web.",p:["Use exactly one `<h1>` per page; do not skip heading levels","`<strong>` means important, `<em>` means emphasised","Link text should describe the destination, not say 'click here'"],c:`<h1>My Baking Diary</h1>
<p>Today I baked <strong>sourdough</strong>
for the first time.</p>

<h2>What I learned</h2>
<p>Read my <a href='notes.html'>full notes</a>.</p>`,task:"Build a mini article: one h1, two h2 sections, three paragraphs and two links with descriptive text.",q:"How many h1 headings should a page have?",o:["One","Three","As many as look good"],a:0,why:"One h1 per page keeps the structure clear for readers and search engines."},
  {s:0,t:"Images, lists & tables",m:30,i:"Images need two attributes: `src` for the file and `alt` for a text description, which screen readers speak aloud and browsers show if the image fails. Lists group related items, and tables are only for data that truly belongs in rows and columns.",p:["Always write meaningful `alt` text for content images","`<ul>` is a bulleted list, `<ol>` is a numbered list","Tables use `<tr>` for rows, `<th>` for headers, `<td>` for cells"],c:`<img src='market.jpg' alt='Vegetable stalls at dawn'>

<ul>
  <li>Tomatoes</li>
  <li>Fresh basil</li>
</ul>

<table>
  <tr><th>Item</th><th>Price</th></tr>
  <tr><td>Bread</td><td>Rs 120</td></tr>
</table>`,task:"Make a shopping list with ul, a top-3 list with ol, and a small price table with a header row.",q:"What is alt text for?",o:["Making images load faster","Describing the image when it cannot be seen","Styling the image"],a:1,why:"Alt text is read by screen readers and shown if the image fails to load."},
  {s:0,t:"Forms & inputs",m:30,i:"Forms collect information: names, emails, messages, choices. Every input needs a label so users — and assistive technology — know what to type. Choosing the right input type gives mobile users the right keyboard for free.",p:["Connect each `<label>` to its input with `for` and `id`","Use types like `email`, `password`, `number` and `date`","`required` makes the browser check before submitting"],c:`<form>
  <label for='name'>Your name</label>
  <input id='name' type='text' required>

  <label for='mail'>Email</label>
  <input id='mail' type='email' required>

  <button type='submit'>Send</button>
</form>`,task:"Build a contact form with name, email, a message textarea and a submit button. Test the required check by submitting empty.",q:"Why does every input need a label?",o:["It looks decorative","So users and screen readers know what to enter","Labels make forms faster"],a:1,why:"Labels explain each field and let screen-reader users complete the form."},
  {s:0,t:"Semantic page structure",m:25,i:"Semantic elements describe what each part of the page is: a header, navigation, main content, sections and a footer. They look the same as plain divs, but they make your page understandable to search engines, screen readers and other developers.",p:["One `<main>` per page holds the unique content","`<nav>` wraps navigation links, `<footer>` closes the page","Reach for `<div>` only when no semantic element fits"],c:`<header>
  <nav>Home · Lessons · Projects</nav>
</header>
<main>
  <section>
    <h1>Welcome</h1>
    <p>Start learning today.</p>
  </section>
</main>
<footer>Built by me, 2026</footer>`,task:"Take your profile page from earlier lessons and rebuild it with header, nav, main, section and footer.",q:"What makes an element semantic?",o:["It is colourful","Its name describes its meaning","It loads first"],a:1,why:"Semantic names like main and footer describe the role of the content."},
  /* Stage 2 · CSS & Layout */
  {s:1,t:"Selectors & the cascade",m:25,i:"CSS rules have two parts: a selector that chooses elements, and declarations that style them. When rules conflict, the cascade decides — more specific selectors win, and later rules beat earlier ones of equal strength.",p:["Select by element `p`, class `.card` or id `#title`","Classes are reusable; ids are unique to one element","Specificity order: id beats class beats element"],c:`p { color: #453a63; }

.card { background: #f8f6fc; }

#title { color: #4c1d95; }

/* this later rule wins for .card text */
.card { color: #1e1238; }`,task:"Style all paragraphs grey, give one card a background with a class, and make the main title purple with an id.",q:"Which selector is most specific?",o:["p",".card","#title"],a:2,why:"An id selector beats class and element selectors in the cascade."},
  {s:1,t:"The box model",m:25,i:"Every element is a box: content in the middle, padding inside the border, the border itself, and margin outside pushing neighbours away. Most layout confusion disappears once you can picture these four layers.",p:["Padding is space inside the border; margin is space outside","`box-sizing: border-box` makes width include padding and border","Margin collapses between stacked elements; padding never does"],c:`* { box-sizing: border-box; }

.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #6d28d9;
  margin: 16px;
}`,task:"Create two cards. Change only padding on one and only margin on the other, and watch what moves.",q:"With border-box, what does width: 300px include?",o:["Content only","Content, padding and border","Content and margin"],a:1,why:"Border-box counts padding and border inside the declared width."},
  {s:1,t:"Colour & typography",m:25,i:"Colour and type carry most of a design's feeling. Pick a small palette — one main colour, one accent, neutrals for text and background — and make sure text contrasts strongly with what sits behind it. Readable beats fashionable.",p:["Hex colours like `#6d28d9` mix red, green and blue","Set a comfortable `line-height` around 1.5 for body text","Limit yourself to two font families per site"],c:`body {
  font-family: Georgia, serif;
  color: #1e1238;
  line-height: 1.6;
}

h1 {
  font-size: 2.4rem;
  color: #4c1d95;
}

.accent { color: #d92662; }`,task:"Choose a palette of three colours and apply it: background, headings and one accent. Check the text is easy to read.",q:"What matters most when choosing text colour?",o:["Matching the logo","Strong contrast with the background","Using the brightest colour"],a:1,why:"Contrast decides whether people can actually read your words."},
  {s:1,t:"Flexbox layouts",m:35,i:"Flexbox arranges items along one direction — a row or a column — and distributes the space between them. It is the perfect tool for navbars, button rows and card strips. Three properties do most of the work.",p:["`display: flex` turns a container into a flex row","`justify-content` spreads items along the row","`align-items` lines them up across the row; `gap` spaces them"],c:`.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}`,task:"Build a navbar: logo on the left, three links on the right, using flexbox only — no margins for positioning.",q:"Which property spreads flex items along the row?",o:["align-items","justify-content","flex-wrap"],a:1,why:"Justify-content controls spacing along the main axis of the row."},
  {s:1,t:"CSS Grid layouts",m:35,i:"Grid arranges items in rows and columns at the same time, like a chessboard you design yourself. The `fr` unit shares leftover space proportionally, and `repeat` with `auto-fit` creates galleries that reflow on their own.",p:["`grid-template-columns` defines the columns","`1fr 2fr` makes the second column twice as wide","`repeat(auto-fit, minmax(200px, 1fr))` builds responsive galleries"],c:`.gallery {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(200px, 1fr));
  gap: 18px;
}`,task:"Make a gallery of six boxes with the auto-fit pattern, then resize the browser and watch the columns reflow.",q:"What does 1fr mean in a grid?",o:["One pixel","One share of the leftover space","One row"],a:1,why:"Fr units divide the free space into proportional shares."},
  {s:1,t:"Buttons, cards & navbars",m:30,i:"Real interfaces are built from components: buttons, cards, navbars. Style each component once with a class, reuse it everywhere, and always design the hover and keyboard-focus states — not just the resting look.",p:["A class like `.btn` styles every button consistently","`:hover` and `:focus-visible` states are part of the design","Soft shadows and rounded corners suggest depth and touchability"],c:`.btn {
  display: inline-block;
  padding: 12px 22px;
  border-radius: 12px;
  background: #6d28d9;
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}
.btn:hover { background: #4c1d95; }
.btn:focus-visible { outline: 3px solid #f2b705; }`,task:"Design one button class and one card class, then build a row of three cards each with a button.",q:"Why style focus-visible?",o:["For decoration","So keyboard users can see where they are","To hide the outline"],a:1,why:"A visible focus state is essential for keyboard navigation."},
  /* Stage 3 · Responsive Design */
  {s:2,t:"Mobile-first thinking",m:20,i:"Most visitors will meet your site on a phone, so design the small screen first and add complexity as space grows. Start with the viewport meta tag, use relative units, and let content stack in a single column by default.",p:["The viewport meta tag makes phones render at true width","Relative units like `rem` and `%` adapt; fixed pixels do not","Single column first, multi-column when there is room"],c:`<meta name='viewport'
  content='width=device-width, initial-scale=1'>

.container {
  width: 92%;
  max-width: 1100px;
  margin: 0 auto;
}`,task:"Add the viewport tag and container pattern to your profile page, then test it at phone width in your browser tools.",q:"What does mobile-first mean?",o:["Only building for phones","Designing the small layout first, then enhancing","Hiding content on mobile"],a:1,why:"You start simple for small screens and layer on complexity for larger ones."},
  {s:2,t:"Media queries",m:30,i:"Media queries apply CSS only when conditions are true — usually when the screen is at least a certain width. Choose breakpoints where your design starts to look stretched, not where a particular device happens to sit.",p:["`@media (min-width: 700px)` means '700px and wider'","Mobile-first designs use min-width queries to add layout","Two or three well-chosen breakpoints cover most sites"],c:`.cards { display: grid; gap: 16px; }

@media (min-width: 700px) {
  .cards {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1000px) {
  .cards {
    grid-template-columns: repeat(3, 1fr);
  }
}`,task:"Take your three cards and make them stack on phones, sit two-across on tablets and three-across on desktops.",q:"In mobile-first CSS, media queries usually use…",o:["max-width","min-width","device-width"],a:1,why:"Min-width queries add layout as screens get wider."},
  {s:2,t:"Fluid type & spacing",m:25,i:"Fixed sizes jump abruptly between breakpoints. Fluid sizing grows smoothly: `clamp()` sets a minimum, a preferred size that scales with the screen, and a maximum — perfect for headlines and section spacing.",p:["`clamp(min, preferred, max)` scales between two limits","`vw` units are relative to the screen width","Fluid spacing keeps rhythm at every size"],c:`h1 {
  font-size: clamp(2rem, 6vw, 3.6rem);
}

section {
  padding: clamp(40px, 8vw, 90px) 0;
}`,task:"Replace your heading size and section padding with clamp() values and resize slowly to feel the smooth scaling.",q:"What does clamp(2rem, 6vw, 3.6rem) do?",o:["Fixes size at 6vw","Scales with screen, between 2rem and 3.6rem","Picks the largest value"],a:1,why:"The middle value scales, but never below the minimum or above the maximum."},
  {s:2,t:"Responsive images",m:25,i:"A huge photo on a small phone wastes data and time. The first rule keeps images inside their container; `srcset` then lets the browser download a size that fits the screen, and `object-fit` crops neatly into fixed frames.",p:["`max-width: 100%` stops images overflowing their container","`srcset` offers several sizes; the browser chooses","`object-fit: cover` fills a frame without distortion"],c:`img {
  max-width: 100%;
  height: auto;
  display: block;
}

.thumb {
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 14px;
}`,task:"Add three images to a grid with the thumb class and confirm they crop evenly without stretching.",q:"What does object-fit: cover do?",o:["Stretches the image","Fills the frame, cropping the overflow","Hides the image"],a:1,why:"Cover fills the whole frame and crops what does not fit, keeping proportions."},
  {s:2,t:"Design basics: hierarchy",m:25,i:"Good design is mostly clear hierarchy: the most important thing is biggest, boldest or most isolated, and related items sit close together. Whitespace is not empty — it is what lets everything else breathe and be understood.",p:["Size, weight and colour create reading order","Group related items with proximity; separate groups with space","Align elements to a shared edge — ragged edges look accidental"],c:`.price {
  font-size: 2rem;
  font-weight: 800;
}

.card h3 { margin-bottom: 6px; }
.card p  { color: #5a4f78; }
.card .btn { margin-top: 18px; }`,task:"Redesign one card using only hierarchy: bigger title, quieter description, generous spacing, one clear button.",q:"What is the main job of whitespace?",o:["Wasting space","Separating groups and aiding reading","Hiding mistakes"],a:1,why:"Whitespace groups related content and makes pages scannable."},
  /* Stage 4 · JavaScript Basics */
  {s:3,t:"Variables & data types",m:30,i:"Variables are labelled boxes for values. Use `const` for values that will not change and `let` for values that will. JavaScript values have types — text (string), numbers, true/false (boolean) — and the type decides what operations make sense.",p:["`const` for fixed values, `let` for changing ones","Strings wear quotes; numbers do not","`typeof` tells you a value's type"],c:`const name = 'Ayesha';
let lessonsDone = 4;
const isLearning = true;

lessonsDone = lessonsDone + 1;
console.log(name + ' finished ' + lessonsDone);
// Ayesha finished 5`,task:"Create variables for your name, your goal and lessons completed. Print a sentence combining all three.",q:"When should you use const?",o:["For every variable","When the value will not be reassigned","Only for numbers"],a:1,why:"Const signals a value that stays fixed, which prevents accidental changes."},
  {s:3,t:"Conditions & logic",m:30,i:"Programs decide with `if`. A condition is either true or false, and comparison operators build those conditions. Combine them with `&&` (and), `||` (or) and `!` (not) to express real rules.",p:["`===` compares value and type; prefer it over `==`","`&&` needs both sides true; `||` needs one","`else if` chains check several possibilities in order"],c:`const score = 72;

if (score >= 90) {
  console.log('Excellent');
} else if (score >= 50) {
  console.log('Passed');
} else {
  console.log('Try again');
}`,task:"Write a program that prints a grade for any score, then test it with 95, 60 and 30.",q:"What does && require?",o:["Either side true","Both sides true","Both sides false"],a:1,why:"The AND operator is true only when both conditions are true."},
  {s:3,t:"Loops",m:30,i:"Loops repeat work without copying code. A `for` loop counts, a `for...of` loop walks through a list, and every loop needs a way to finish — otherwise it runs forever and freezes the page.",p:["`for` loops have a start, a condition and a step","`for...of` visits each item in an array","`break` exits early; `continue` skips one round"],c:`const topics = ['HTML', 'CSS', 'JavaScript'];

for (const topic of topics) {
  console.log('Studying ' + topic);
}

for (let i = 1; i <= 3; i++) {
  console.log('Day ' + i);
}`,task:"Print the numbers 1 to 10, then print only the even ones using a condition inside the loop.",q:"Which loop is best for visiting every array item?",o:["for...of","while true","if"],a:0,why:"For...of hands you each item in turn, with no counting mistakes."},
  {s:3,t:"Functions",m:35,i:"A function packages steps under a name so you can reuse them with different inputs. Parameters are the inputs, `return` hands back a result, and variables created inside stay inside — that privacy is called scope.",p:["Define once with `function name() {}`, call it many times","Parameters receive values; `return` sends one back","Arrow functions `() => {}` are a shorter spelling"],c:`function greet(name, lessons) {
  return 'Hello ' + name +
    ', you finished ' + lessons + ' lessons.';
}

console.log(greet('Bilal', 9));
console.log(greet('Fatima', 21));`,task:"Write a function that converts hours to minutes, and another that builds a welcome message from a name.",q:"What does return do?",o:["Prints to the page","Hands a value back to the caller","Restarts the function"],a:1,why:"Return sends the result back so other code can use it."},
  {s:3,t:"Arrays & objects",m:35,i:"Arrays hold ordered lists — lessons, prices, names — reached by index starting at 0. Objects hold named facts about one thing. Together they model almost all real data: a list of objects is a catalogue, a feed, a class register.",p:["Array indexes start at 0; `length` counts items","`push` adds to the end; `map` transforms every item","Object values are read with dot notation: `user.name`"],c:`const lessons = ['HTML', 'CSS', 'JS'];
lessons.push('Git');
console.log(lessons[0]); // HTML

const learner = {
  name: 'Hassan',
  stage: 2,
  done: 11
};
console.log(learner.name + ' is on stage ' + learner.stage);`,task:"Make an array of your five favourite foods and an object describing you. Print the second food and your name.",q:"What is the index of the first array item?",o:["1","0","-1"],a:1,why:"JavaScript counts array positions from zero."},
  {s:3,t:"Debugging with the console",m:25,i:"Every developer spends half their time debugging. The console is your window into the program: log values, read error messages from the top, and change one thing at a time. An error message is a clue, not a failure.",p:["`console.log` shows values while the program runs","Read the first error first — later ones often follow from it","Check types with `typeof` when maths looks wrong"],c:`const price = '500';
const total = price + 100;
console.log(total);        // '500100' — text joined!
console.log(typeof price); // 'string'

const fixed = Number(price) + 100;
console.log(fixed);        // 600`,task:"Deliberately break a small program three ways, read each error, and write down what it told you.",q:"What does '500' + 100 produce?",o:["600","'500100'","An error"],a:1,why:"Adding text and a number joins them as text. Convert with Number() first."},
  /* Stage 5 · Interactive Web Apps */
  {s:4,t:"Selecting & changing elements",m:35,i:"The DOM is the browser's live model of your page, and JavaScript can reach into it. Select an element with `querySelector`, then change its text, classes or styles — the page updates instantly, no reload needed.",p:["`querySelector('.card')` finds the first match","`textContent` changes text safely","`classList.add` and `toggle` switch styles via CSS classes"],c:`const title = document.querySelector('#title');
title.textContent = 'Welcome back!';

const card = document.querySelector('.card');
card.classList.add('highlight');`,task:"Select a heading and a paragraph, change both texts, and toggle a highlight class on a card.",q:"Which method selects the first matching element?",o:["querySelector","getElementByTag","findFirst"],a:0,why:"QuerySelector takes any CSS selector and returns the first match."},
  {s:4,t:"Events: click, input, submit",m:35,i:"Events are how pages listen: a click, a keystroke, a form submission. `addEventListener` registers your function to run when the event happens, and the event object tells you exactly what occurred.",p:["`addEventListener('click', fn)` runs fn on every click","The `input` event fires on every keystroke","`event.preventDefault()` stops a form reloading the page"],c:`const button = document.querySelector('#countBtn');
const output = document.querySelector('#count');
let clicks = 0;

button.addEventListener('click', function () {
  clicks = clicks + 1;
  output.textContent = 'Clicks: ' + clicks;
});`,task:"Build a counter with plus and minus buttons, and a text input that mirrors what you type below it.",q:"What does preventDefault do on form submit?",o:["Clears the form","Stops the page reloading","Validates the fields"],a:1,why:"It cancels the browser's default submit-and-reload behaviour."},
  {s:4,t:"Forms with validation",m:30,i:"Never trust input blindly. Check values before accepting them, explain problems in plain words next to the field, and keep the user's typing intact when something is wrong. Good validation feels like help, not punishment.",p:["`trim()` removes accidental spaces before checking","Show one clear message per problem, near the field","Validate on submit, and re-check as the user fixes it"],c:`form.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = nameInput.value.trim();

  if (name === '') {
    error.textContent = 'Please enter your name.';
    return;
  }
  error.textContent = '';
  success.textContent = 'Welcome, ' + name + '!';
});`,task:"Validate a signup form: name required, email must contain @, password at least 6 characters.",q:"Why trim input before checking?",o:["To shorten names","Spaces alone should count as empty","It speeds up the form"],a:1,why:"Without trim, three spaces would pass an empty check."},
  {s:4,t:"Local storage basics",m:30,i:"Local storage lets a page remember small amounts of data in the browser between visits — a theme choice, a to-do list, progress. It stores text only, so objects travel through `JSON.stringify` and back through `JSON.parse`.",p:["`localStorage.setItem(key, value)` saves text","`getItem` returns the text, or `null` if absent","Stringify objects to save; parse them to load"],c:`const tasks = ['Read lesson', 'Build project'];
localStorage.setItem('tasks', JSON.stringify(tasks));

const saved = localStorage.getItem('tasks');
const loaded = saved ? JSON.parse(saved) : [];
console.log(loaded.length); // 2`,task:"Save your name and stage number, reload the page, and print them back from storage.",q:"What type of data does local storage hold?",o:["Objects directly","Text only","Files"],a:1,why:"Everything is stored as text, which is why JSON conversion is needed."},
  {s:4,t:"Fetching API data",m:40,i:"APIs let your page ask other services for live data — weather, prices, quotes. `fetch` sends the request, `await` waits for the answer, and `.json()` turns the reply into usable objects. Wrap it in try/catch because networks fail.",p:["`async` functions can `await` slow operations","Always handle failure with `try` and `catch`","Check `response.ok` before trusting the data"],c:`async function loadQuote() {
  try {
    const res = await fetch('https://api.example.com/quote');
    if (!res.ok) throw new Error('Request failed');
    const data = await res.json();
    console.log(data.text);
  } catch (err) {
    console.log('Could not load. Try again.');
  }
}`,task:"Fetch data from any public test API and display two fields from the response on the page.",q:"Why wrap fetch in try/catch?",o:["It makes it faster","Network requests can fail","It is required syntax"],a:1,why:"Connections drop and servers error; catch lets you respond gracefully."},
  {s:4,t:"Showing loading & error states",m:30,i:"Between clicking and receiving, users need feedback. Design three states for every data view: loading, success and error — plus an empty state when there is simply nothing to show. Silence is the worst interface.",p:["Show a loading message immediately, before fetching","Error states should offer a retry action","Empty is a state too: explain what will appear here"],c:`async function showWeather() {
  box.textContent = 'Loading weather...';
  try {
    const data = await getWeather();
    box.textContent = data.city + ': ' + data.temp + '°C';
  } catch (err) {
    box.textContent = 'Weather unavailable. ';
    box.appendChild(retryButton);
  }
}`,task:"Add loading, error and empty states to your API project. Simulate an error by breaking the URL once.",q:"When should the loading state appear?",o:["After data arrives","Immediately when loading starts","Only on slow phones"],a:1,why:"Instant feedback tells users their action worked."},
  /* Stage 6 · Git, Deploy & Portfolio */
  {s:5,t:"Git basics: commit & history",m:35,i:"Git records snapshots of your project so you can experiment safely and undo mistakes. The rhythm is simple: check status, stage changes with add, and commit with a message that explains why. Small, frequent commits tell a clear story.",p:["`git status` shows what changed since the last snapshot","`git add` stages changes; `git commit` saves them","Write messages like 'Add contact form', not 'stuff'"],c:`git init
git status
git add index.html style.css
git commit -m "Add homepage with hero section"
git log --oneline`,task:"Initialise Git in your profile project, make three small commits, and read your history with git log.",q:"What does a commit do?",o:["Uploads to the internet","Saves a snapshot of staged changes","Deletes old files"],a:1,why:"A commit is a permanent snapshot you can return to."},
  {s:5,t:"GitHub & sharing code",m:30,i:"GitHub hosts your repositories online: backup, portfolio and collaboration in one place. Push sends your commits up, pull brings others' work down, and branches let you try ideas without endangering the main version.",p:["A remote is the online copy; `origin` is its usual name","`git push` uploads commits, `git pull` downloads them","Branches isolate experiments until they are ready"],c:`git remote add origin https://github.com/you/portfolio.git
git branch -M main
git push -u origin main

git checkout -b new-design
# experiment safely here`,task:"Create a GitHub account, push your profile project, and view your code in the browser.",q:"What is a branch for?",o:["Backing up photos","Trying changes without touching main","Speeding up Git"],a:1,why:"Branches keep experiments separate until you merge them."},
  {s:5,t:"Deploying a live site",m:30,i:"Deploying means putting your files on a public server so anyone with the link can visit. Static sites — HTML, CSS, JavaScript — can be hosted free in minutes. Before sharing, test every link and view the site on a real phone.",p:["Static hosting serves your files exactly as they are","Check links, images and forms on the live version","HTTPS should be on — browsers warn visitors otherwise"],c:`Before you share your link:
[ ] Every link opens the right page
[ ] Images load (check file name spelling)
[ ] Layout works on a phone
[ ] Page title and favicon are set
[ ] No placeholder text remains`,task:"Deploy your portfolio to a static host, open it on your phone, and send the link to one friend.",q:"What is a static site?",o:["A site that never changes colour","Files served as-is, no server code","A site without images"],a:1,why:"Static hosting simply delivers your HTML, CSS and JS files."},
  {s:5,t:"Writing a project README",m:25,i:"The README is your project's front door. In one screen it should say what the project is, show it working, list what you built and explain how to run it. Employers read READMEs before they read code.",p:["Start with a one-line description and a live link","A screenshot or demo GIF earns instant understanding","List the skills each project demonstrates"],c:`# Tip Calculator

Splits a restaurant bill between friends.
Live demo: https://you.github.io/tip-calc

## Built with
HTML, CSS Flexbox, vanilla JavaScript

## What I learned
Form validation and live recalculation.`,task:"Write READMEs for two of your stage projects, each with a description, live link and skills list.",q:"What should a README lead with?",o:["Your life story","What the project is, with a live link","A list of bugs"],a:1,why:"Visitors decide in seconds; clarity and a demo win attention."},
  {s:5,t:"Portfolio structure",m:30,i:"A portfolio is an argument: here is what I can do, and here is the proof. Lead with your name and role, show projects with screenshots and outcomes, tell a short honest story about yourself, and make contact effortless.",p:["Each project: screenshot, one-line outcome, live link, code link","Order projects strongest first, not oldest first","One clear contact method beats five buried ones"],c:`Portfolio sections:
1. Hero — name, role, one-line promise
2. Projects — 4 to 6, strongest first
3. Skills — only what your projects prove
4. About — short, human, specific
5. Contact — form or email, easy to find`,task:"Assemble your final portfolio from your five stage projects, strongest first, each with a live link.",q:"How should projects be ordered?",o:["Oldest first","Strongest first","Alphabetically"],a:1,why:"Visitors judge by the first project they see."},
  {s:5,t:"Your next steps after the path",m:20,i:"Finishing this path makes you a front-end developer with proof of work. From here, deepen one direction at a time: a framework like React, back-end basics, or design. Keep building weekly — skills grow by shipping, not by collecting courses.",p:["Choose one next direction based on your goal","Rebuild an old project with new skills to feel progress","Apply, freelance or volunteer before you feel 'ready'"],c:`Your royal road continues:
- Job goal      -> framework + interview practice
- Freelance     -> client projects + communication
- Curiosity     -> Python, our next DevRoyal path

Rule: one new thing, built weekly.`,task:"Write your next 4-week plan: one direction, one project per week, and one person to show your work to.",q:"What grows skills fastest after the path?",o:["Collecting more courses","Building and shipping weekly","Waiting to feel ready"],a:1,why:"Regular building turns knowledge into proven ability."}
  ];

  /* ---------- Python path data ---------- */
  var PY_STAGES=[
    {title:"Python Foundations",sub:"Your first programs, variables and text",weeks:"Week 1–2",
     desc:"Meet Python, the friendly language behind websites, data science and automation. Write your first programs, store values in variables, do maths, work with text and ask the user questions.",
     outcome:"You can write small programs that take input, calculate and print clear answers.",
     lessons:["What Python is & your first program","Variables & data types","Numbers & maths","Strings & f-strings","Input & output","Errors & debugging basics"],
     project:"Personal intro card",projectNote:"A program that asks your name, city and goal, then prints a neat royal intro card about you."},
    {title:"Decisions & Loops",sub:"Programs that choose and repeat",weeks:"Week 3–4",
     desc:"Teach your programs to decide with if statements and to repeat work with loops. This is where code starts to feel alive — games, checks and counters all live here.",
     outcome:"You can build programs that react to different situations and repeat tasks without copy-pasting.",
     lessons:["Booleans & comparisons","Making decisions: if, elif, else","Logical operators: and, or, not","While loops","For loops & range","Loop control: break & continue"],
     project:"Number guessing game",projectNote:"The computer picks a secret number; the player guesses with higher/lower hints until they win."},
    {title:"Data Structures",sub:"Lists, dictionaries and organised data",weeks:"Week 5–6",
     desc:"Real programs hold collections: marks, names, prices, students. Learn lists, tuples, sets and dictionaries — and how to search, sort and summarise them.",
     outcome:"You can store, organise and analyse collections of real data.",
     lessons:["Lists: ordered collections","List methods & slicing","Tuples & sets","Dictionaries: key and value","Nested data: lists of dictionaries","List comprehensions"],
     project:"Student marks manager",projectNote:"Add students and marks, then print the class average, the topper and a pass/fail report."},
    {title:"Functions & Files",sub:"Reusable code and saved data",weeks:"Week 7–8",
     desc:"Package your code into functions you can reuse, borrow power from Python's built-in modules, save data to files so it survives after the program closes, and handle errors gracefully.",
     outcome:"You can write organised programs that remember data between runs.",
     lessons:["Defining functions","Parameters & return values","Scope & default values","Modules: random, math, datetime","Reading & writing files","Error handling: try & except"],
     project:"Expense tracker with a file",projectNote:"Record daily expenses, save them to a file, and print totals by category whenever you run it."},
    {title:"Real-World Python",sub:"Objects, JSON, automation & APIs",weeks:"Week 9–10",
     desc:"Step into the Python people use at work: classes and objects, JSON data, dates and schedules, automating boring file tasks, and fetching live data from the internet.",
     outcome:"You can build a complete, useful Python application and know exactly what to learn next.",
     lessons:["Classes & objects","Working with JSON","Dates, time & schedules","Automating files & folders","Talking to APIs","Your next steps after Python"],
     project:"Royal task manager",projectNote:"A complete command-line app: add, list, complete and delete tasks, saved safely in a JSON file."}
  ];

  var PY_LESSONS=[
  /* Stage 1 · Python Foundations */
  {s:0,t:"What Python is & your first program",m:20,i:"Python is a programming language loved for its clear, readable style — code that looks almost like English. It powers websites, data analysis, automation and artificial intelligence. A Python program is a text file ending in `.py`, and `print()` shows output on the screen.",p:["Install Python from python.org, then write code in any editor like VS Code","`print()` displays text or values; text goes inside quotes","Python reads your file top to bottom, one line at a time"],c:`# my first program
print("Hello, I am learning Python")
print("DevRoyal")
print(2 + 3)`,task:"Create hello.py. Print your name, your city and one goal for this year, each on its own line.",q:"What does the print function do?",o:["Saves the file","Shows output on the screen","Starts Python"],a:1,why:"Print displays values so you can see what your program produced."},
  {s:0,t:"Variables & data types",m:25,i:"A variable is a named box that holds a value. You create one with `=` — the name on the left, the value on the right. Every value has a type: text is a string, whole numbers are integers, decimals are floats, and `True`/`False` are booleans.",p:["Names use letters, numbers and underscores, and cannot start with a number","`type()` tells you what kind of value you have","A variable can be reassigned; the newest value wins"],c:`name = "Ayesha"
age = 21
height = 5.4
is_student = True

print(name, age)
print(type(age))     # int
print(type(name))    # str

age = age + 1
print(age)           # 22`,task:"Make variables for your name, age, favourite subject and whether you are a student. Print them all with type() checks.",q:"Which of these is a string?",o:["42","\"42\"","True"],a:1,why:"Quotes make it text, even when the characters are digits."},
  {s:0,t:"Numbers & maths",m:25,i:"Python is a powerful calculator. Beyond `+ - * /`, it has `//` for whole-number division, `%` for the remainder, and `**` for powers. Division with `/` always gives a float, and brackets control the order of operations, just like in school maths.",p:["`%` (modulo) gives the remainder — perfect for even/odd checks","`**` means power: `2 ** 3` is 8","`round()`, `abs()`, `min()` and `max()` are built in"],c:`price = 450
quantity = 3
total = price * quantity
print(total)          # 1350

print(17 // 5)        # 3
print(17 % 5)         # 2
print(2 ** 10)        # 1024
print(round(3.14159, 2))  # 3.14`,task:"A shop sells notebooks at Rs 180. Write code for the cost of 7 notebooks, then check whether 7 is odd using %.",q:"What is 17 % 5?",o:["3","2","3.4"],a:1,why:"17 divided by 5 is 3 with a remainder of 2 — modulo returns the remainder."},
  {s:0,t:"Strings & f-strings",m:30,i:"Strings are text, and Python gives you rich tools for them: joining with `+`, repeating with `*`, and methods like `.upper()`, `.lower()` and `.strip()`. The cleanest way to build messages is an f-string — put `f` before the quotes and drop variables inside curly braces.",p:["f-strings: `f\"Hello {name}\"` inserts the variable's value","`.strip()` removes spaces from both ends; `.title()` capitalises words","`len()` counts characters; strings can be indexed from 0"],c:`name = "bilal"
city = "Lahore"
lessons = 12

print(name.title())            # Bilal
print(len(name))               # 5
message = f"{name.title()} from {city} finished {lessons} lessons."
print(message)`,task:"Store your name and goal. Print one f-string sentence about both, with your name in title case.",q:"What makes an f-string special?",o:["It is faster to type","Variables inside {} are inserted into the text","It only works with numbers"],a:1,why:"The f prefix lets Python evaluate expressions inside curly braces."},
  {s:0,t:"Input & output",m:25,i:"Programs become useful when they talk with the user. `input()` pauses, shows a prompt and returns whatever the user types — always as a string. To do maths with it, convert with `int()` or `float()` first.",p:["`input()` always returns a string, even if the user types digits","Convert with `int()` for whole numbers, `float()` for decimals","Combine input, calculation and an f-string reply"],c:`name = input("What is your name? ")
age = int(input("How old are you? "))

next_year = age + 1
print(f"Hello {name}, next year you will be {next_year}.")`,task:"Ask for two numbers, convert them, and print their sum, difference and product in one f-string each.",q:"The user types 5 at an input() prompt. What do you receive?",o:["The number 5","The string \"5\"","An error"],a:1,why:"Input always returns text; convert it before doing maths."},
  {s:0,t:"Errors & debugging basics",m:25,i:"Every programmer meets errors daily. Python's error messages name the problem and the line number — read them calmly from the bottom up. The three you will meet first are SyntaxError (typing), NameError (unknown variable) and TypeError (wrong type).",p:["The last line of the traceback names the error type","Check spelling and capitalisation — Python is case-sensitive","Print variables step by step to find where values go wrong"],c:`score = "90"
# print(score + 10)   # TypeError: text + number

score = int(score)
print(score + 10)     # 100

name = "Fatima"
print(name)           # NameError if spelled 'Name'`,task:"Deliberately cause a NameError and a TypeError. Read each message, write down the line number, then fix both.",q:"What does a NameError usually mean?",o:["The file is missing","A variable name is misspelled or not created yet","Python is broken"],a:1,why:"Python cannot find that name — check spelling and order."},
  /* Stage 2 · Decisions & Loops */
  {s:1,t:"Booleans & comparisons",m:25,i:"A boolean is simply `True` or `False` — the answer to a yes/no question. Comparison operators ask those questions: `==` equal, `!=` not equal, and `<`, `>`, `<=`, `>=` for size. Note that `=` assigns while `==` compares; mixing them is the classic beginner bug.",p:["`==` compares, `=` assigns — never confuse them","Comparisons produce True or False values you can store","Strings compare alphabetically and are case-sensitive"],c:`marks = 72
print(marks >= 50)     # True
print(marks == 100)    # False
print(marks != 72)     # False

passed = marks >= 50
print("Passed:", passed)`,task:"Store your age. Print whether you are 18 or older, whether your age equals 21, and whether it is not 21.",q:"What does marks == 100 do?",o:["Sets marks to 100","Checks if marks equals 100","Adds 100 to marks"],a:1,why:"Double equals compares; single equals assigns."},
  {s:1,t:"Making decisions: if, elif, else",m:30,i:"An `if` statement runs its indented block only when the condition is True. `elif` checks further possibilities in order, and `else` catches everything left. Indentation is not decoration in Python — it is how Python knows which lines belong to which block.",p:["Indent with 4 spaces; lines at the same level form one block","Python checks conditions top to bottom and runs the first match","Order matters: put the strictest condition first"],c:`marks = 72

if marks >= 90:
    print("Excellent")
elif marks >= 50:
    print("Passed")
else:
    print("Try again")`,task:"Ask the user for marks and print a grade: A for 80+, B for 60+, C for 50+, otherwise Fail.",q:"In Python, what defines a code block?",o:["Curly braces {}","Indentation","Semicolons"],a:1,why:"Python uses indentation instead of braces to group lines."},
  {s:1,t:"Logical operators: and, or, not",m:25,i:"Real rules combine conditions. `and` needs both sides True, `or` needs at least one, and `not` flips True to False. Together they express rules like 'discount if student and under 25'.",p:["`and`: both must be True","`or`: one True is enough","`not` reverses a boolean"],c:`age = 20
is_student = True

if is_student and age < 25:
    print("Student discount applied")

day = "Saturday"
if day == "Saturday" or day == "Sunday":
    print("Weekend - time to practise")`,task:"A library lends books if the member is over 12 and has no fine. Write the check with and, then print the result.",q:"When is A and B true?",o:["When either is true","Only when both are true","When both are false"],a:1,why:"And requires both conditions to hold."},
  {s:1,t:"While loops",m:30,i:"A `while` loop repeats its block as long as the condition stays True. Something inside must eventually make the condition False — usually a counter that changes — otherwise the loop runs forever. While loops shine when you do not know in advance how many rounds you need.",p:["Check the condition before every round","Update the counter inside the loop, or it never ends","Press Ctrl+C to stop a runaway loop"],c:`count = 1
while count <= 5:
    print("Lesson", count)
    count = count + 1

print("Done")`,task:"Print the numbers from 10 down to 1 with a while loop, then print 'Blast off'.",q:"What happens if the condition never becomes False?",o:["Python stops it after 100 rounds","The loop runs forever","An error appears immediately"],a:1,why:"Nothing stops a while loop except its condition turning False."},
  {s:1,t:"For loops & range",m:30,i:"A `for` loop visits each item in a sequence — every character in a string, every number in a range. `range(5)` produces 0 to 4, `range(1, 6)` produces 1 to 5, and a third value sets the step. When you know the count, for is the right tool.",p:["`range(stop)` starts at 0 and excludes the stop value","`range(start, stop, step)` gives full control","The loop variable takes each value in turn"],c:`for number in range(1, 6):
    print(number)

for letter in "Royal":
    print(letter)

total = 0
for n in range(1, 101):
    total = total + n
print("Sum 1 to 100:", total)`,task:"Print the multiplication table of 7 from 7x1 to 7x10 using a for loop and f-strings.",q:"What does range(3) produce?",o:["1, 2, 3","0, 1, 2","0, 1, 2, 3"],a:1,why:"Range starts at 0 and stops before the given number."},
  {s:1,t:"Loop control: break & continue",m:25,i:"Two keywords steer loops from inside. `break` exits the loop immediately — perfect when you found what you searched for. `continue` skips the rest of the current round and moves to the next. Used well, they keep loop logic clean.",p:["`break` leaves the loop completely","`continue` skips to the next round","Both work in while and for loops"],c:`for number in range(1, 11):
    if number % 2 == 0:
        continue          # skip evens
    print(number)         # 1 3 5 7 9

for guess in [4, 9, 7, 2]:
    if guess == 7:
        print("Found it")
        break`,task:"Loop from 1 to 20. Skip multiples of 3 with continue, and break when you reach 17.",q:"What does continue do?",o:["Ends the loop","Skips to the next round","Restarts the program"],a:1,why:"Continue abandons the current round but keeps looping."},
  /* Stage 3 · Data Structures */
  {s:2,t:"Lists: ordered collections",m:30,i:"A list holds many values in order, written with square brackets. Items are reached by index starting at 0, negative indexes count from the end, and lists can grow and change — unlike strings, they are mutable.",p:["Indexes start at 0; `items[-1]` is the last item","`len()` counts items; `in` checks membership","Lists can hold mixed types, but one type per list is cleaner"],c:`subjects = ["HTML", "CSS", "Python", "Java"]
print(subjects[0])     # HTML
print(subjects[-1])    # Java
print(len(subjects))   # 4
print("Python" in subjects)  # True

subjects[1] = "JavaScript"
print(subjects)`,task:"Make a list of five foods. Print the first, the last, the count, and whether 'pizza' is in the list.",q:"What is items[-1]?",o:["An error","The last item","The first item"],a:1,why:"Negative indexes count backwards from the end."},
  {s:2,t:"List methods & slicing",m:30,i:"Lists come with methods: `append` adds to the end, `insert` adds at a position, `remove` deletes a value, `pop` takes one out, and `sort` orders the list. Slicing with `items[1:3]` copies a section — the same range idea you met in loops.",p:["`append` grows the list; `pop` returns and removes an item","`sort()` changes the list in place; `sorted()` returns a copy","Slices exclude the end index, like range"],c:`marks = [72, 85, 60]
marks.append(91)
marks.sort()
print(marks)           # [60, 72, 85, 91]
print(marks[1:3])      # [72, 85]
print(sum(marks) / len(marks))   # average`,task:"Start with three prices. Append two more, sort them, and print the cheapest, the most expensive and the total.",q:"What does marks[1:3] return?",o:["Items at index 1 and 2","Items at index 1, 2 and 3","Only index 3"],a:0,why:"Slices include the start index and exclude the end."},
  {s:2,t:"Tuples & sets",m:25,i:"A tuple is a list that cannot change — ideal for fixed data like coordinates or RGB colours. A set holds unique values with no duplicates and no order, which makes it perfect for removing repeats and checking membership quickly.",p:["Tuples use parentheses and are immutable","Sets use braces and automatically drop duplicates","Convert a list to a set to find its unique values"],c:`point = (24.86, 67.00)     # Karachi coordinates
print(point[0])

tags = ["python", "code", "python", "royal", "code"]
unique = set(tags)
print(unique)              # each value once
print(len(unique))         # 3`,task:"Make a list of cities with some repeats. Use a set to print the unique cities and how many there are.",q:"What is special about a set?",o:["It keeps items sorted","It stores each value only once","It cannot hold strings"],a:1,why:"Sets enforce uniqueness automatically."},
  {s:2,t:"Dictionaries: key and value",m:35,i:"A dictionary maps keys to values — like a real dictionary maps words to meanings. Instead of index numbers, you look values up by name: `student[\"name\"]`. Dictionaries model real things beautifully: a user, a product, a settings file.",p:["Keys are usually strings; values can be anything","`get()` returns a default instead of crashing on missing keys","Loop with `.items()` to visit every key and value"],c:`student = {
    "name": "Hassan",
    "age": 22,
    "course": "Python",
    "marks": 88
}

print(student["name"])
student["marks"] = 92
print(student.get("city", "Not set"))

for key, value in student.items():
    print(key, "->", value)`,task:"Create a dictionary for a book: title, author, pages, price. Print each pair, then update the price.",q:"How do you read the value for key 'name'?",o:["student.name","student[\"name\"]","student(0)"],a:1,why:"Dictionaries are accessed by key in square brackets."},
  {s:2,t:"Nested data: lists of dictionaries",m:35,i:"Combine the structures and you can model almost anything: a list of student dictionaries is a class register; a dictionary containing lists is a timetable. This nested shape is exactly how real data arrives from files and APIs later in this path.",p:["Each dictionary in the list is one record","Loop the list, then read keys from each record","Accumulate totals and track the best record as you go"],c:`students = [
    {"name": "Ayesha", "marks": 91},
    {"name": "Bilal", "marks": 74},
    {"name": "Fatima", "marks": 88},
]

total = 0
for s in students:
    print(s["name"], s["marks"])
    total = total + s["marks"]

print("Average:", total / len(students))`,task:"Build a list of three products with name and price. Print each, the total cost, and the most expensive product's name.",q:"In a list of dictionaries, each dictionary usually represents…",o:["One record, like one student","A Python error","A function"],a:0,why:"This is the standard shape for tabular data in Python."},
  {s:2,t:"List comprehensions",m:30,i:"A list comprehension builds a new list in one readable line: the expression, then the loop, then an optional filter. It replaces the append-in-a-loop pattern and, once it clicks, you will see it everywhere in real Python code.",p:["Pattern: `[expression for item in items if condition]`","The filter part is optional","Keep them simple — if it needs two lines, use a normal loop"],c:`numbers = [1, 2, 3, 4, 5, 6]

squares = [n * n for n in numbers]
print(squares)         # [1, 4, 9, 16, 25, 36]

evens = [n for n in numbers if n % 2 == 0]
print(evens)           # [2, 4, 6]`,task:"From marks [45, 72, 88, 39, 95], build a list of passing marks (50+) and a list of marks with 5 bonus points added.",q:"What does [n*2 for n in [1,2,3]] give?",o:["[2, 4, 6]","[1, 2, 3, 1, 2, 3]","6"],a:0,why:"Each item is doubled into the new list."},
  /* Stage 4 · Functions & Files */
  {s:3,t:"Defining functions",m:30,i:"A function packages steps under a name so you can run them whenever you need, without repeating code. Define it once with `def`, then call it by name with parentheses. Good functions do one clear job and have names that say what they do.",p:["`def name():` starts a definition; the body is indented","Defining does not run the code — calling does","Name functions with verbs: `calculate_total`, `print_report`"],c:`def greet():
    print("Welcome to DevRoyal")
    print("Learn, build, reign")

greet()
greet()`,task:"Write a function show_menu() that prints three menu lines. Call it twice.",q:"When does a function's code run?",o:["When it is defined","When it is called","When the file is saved"],a:1,why:"Defining only registers the function; calling executes it."},
  {s:3,t:"Parameters & return values",m:35,i:"Parameters let a function receive inputs, and `return` hands a result back to the caller. This turns functions into building blocks: `total = add(4, 5)` stores 9. A function without return gives back `None`.",p:["Parameters are placeholders; arguments are the real values","`return` ends the function and sends one value back","Returned values can be stored, printed or passed onward"],c:`def add(a, b):
    return a + b

def grade(marks):
    if marks >= 50:
        return "Pass"
    return "Fail"

print(add(4, 5))       # 9
print(grade(72))       # Pass
print(grade(30))       # Fail`,task:"Write area(length, width) returning the area, and is_even(number) returning True or False. Test both.",q:"What does return do?",o:["Prints the value","Sends a value back to the caller","Restarts the function"],a:1,why:"Return hands the result back so other code can use it."},
  {s:3,t:"Scope & default values",m:30,i:"Variables created inside a function live only there — that privacy is called scope, and it stops functions from interfering with each other. Default parameter values make arguments optional: callers can override them or accept the sensible default.",p:["Local variables disappear when the function ends","Defaults are written as `def greet(name=\"friend\")`","Prefer passing values in and returning results out"],c:`def greet(name="friend", title=""):
    message = f"Hello {title} {name}"
    return message.strip()

print(greet())                 # Hello friend
print(greet("Ayesha"))         # Hello Ayesha
print(greet("Khan", "Mr"))     # Hello Mr Khan`,task:"Write power(base, exponent=2) that returns base raised to exponent. Test it with one argument and with two.",q:"A variable created inside a function is…",o:["Available everywhere","Local to that function","Saved to a file"],a:1,why:"Scope keeps function variables private."},
  {s:3,t:"Modules: random, math, datetime",m:30,i:"Python ships with a huge standard library of ready-made modules. `import` brings one in: `random` for games and choices, `math` for advanced maths, `datetime` for dates. Standing on these shoulders is how real Python programs get built fast.",p:["`import random` then `random.randint(1, 6)` rolls a dice","`from math import sqrt` imports just one tool","The standard library is free and already installed"],c:`import random
import math
from datetime import date

print(random.randint(1, 6))       # dice roll
print(random.choice(["red", "gold", "purple"]))
print(math.sqrt(144))             # 12.0
print(date.today())`,task:"Simulate rolling two dice ten times and print each pair. Then print today's date.",q:"What does random.randint(1, 6) return?",o:["Always 6","A whole number from 1 to 6","A decimal"],a:1,why:"Randint includes both end values."},
  {s:3,t:"Reading & writing files",m:35,i:"Variables vanish when a program ends; files remember. Open a file with `with open(...)` — mode `\"w\"` writes, `\"a\"` appends, `\"r\"` reads — and the `with` block closes it safely for you. This is how your expense tracker will survive between runs.",p:["`\"w\"` overwrites, `\"a\"` adds to the end, `\"r\"` reads","`with` closes the file automatically, even on errors","Read lines with a for loop over the file"],c:`with open("notes.txt", "w") as file:
    file.write("Lesson 1 done\\n")
    file.write("Lesson 2 done\\n")

with open("notes.txt", "a") as file:
    file.write("Lesson 3 done\\n")

with open("notes.txt") as file:
    for line in file:
        print(line.strip())`,task:"Write your three goals to goals.txt, append a fourth, then read the file back and print each goal numbered.",q:"Which mode adds to a file without erasing it?",o:["\"w\"","\"a\"","\"r\""],a:1,why:"Append mode keeps existing content and adds at the end."},
  {s:3,t:"Error handling: try & except",m:30,i:"Some errors are expected: the user types letters where a number belongs, a file is missing. `try` attempts the risky code and `except` catches the failure so your program can respond politely instead of crashing.",p:["Put only the risky lines inside `try`","Catch specific errors like `ValueError` where you can","Show a helpful message and let the user try again"],c:`while True:
    text = input("Enter your age: ")
    try:
        age = int(text)
        break
    except ValueError:
        print("Please type a number, like 21.")

print(f"You are {age} years old.")`,task:"Ask for a price and quantity. Use try/except so bad input shows a friendly message instead of crashing.",q:"What is try/except for?",o:["Making code faster","Handling expected errors gracefully","Hiding all bugs"],a:1,why:"It lets the program recover from predictable failures."},
  /* Stage 5 · Real-World Python */
  {s:4,t:"Classes & objects",m:40,i:"A class is a blueprint; an object is a thing built from it. A `Student` class can hold each student's name and marks, plus methods that act on them. This object-oriented style organises larger programs — and it is the doorway to frameworks later.",p:["`__init__` runs when an object is created and sets its data","`self` refers to the object itself","Methods are functions that belong to the class"],c:`class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def result(self):
        if self.marks >= 50:
            return "Pass"
        return "Fail"

s1 = Student("Ayesha", 91)
s2 = Student("Bilal", 42)
print(s1.name, s1.result())
print(s2.name, s2.result())`,task:"Create a Book class with title, author and pages, plus a method that prints a one-line summary. Make two books.",q:"What is an object?",o:["A blueprint","An instance built from a class","A type of loop"],a:1,why:"The class is the blueprint; objects are the things built from it."},
  {s:4,t:"Working with JSON",m:35,i:"JSON is the universal language for structured data — dictionaries and lists written as text. Python's `json` module converts between the two worlds: `json.dump` saves your data to a file, `json.load` reads it back as real Python objects. Your task manager will live on this.",p:["JSON looks like Python dicts and lists, with double quotes","`json.dump(data, file)` saves; `json.load(file)` loads","Handle a missing file with try/except and start empty"],c:`import json

tasks = [
    {"title": "Finish Python stage 5", "done": False},
    {"title": "Build task manager", "done": True},
]

with open("tasks.json", "w") as file:
    json.dump(tasks, file)

with open("tasks.json") as file:
    loaded = json.load(file)

print(loaded[0]["title"])`,task:"Save a dictionary of your profile (name, course, lessons done) to profile.json, load it back and print each value.",q:"What does json.load do?",o:["Deletes a JSON file","Reads JSON text into Python objects","Prints JSON nicely"],a:1,why:"Load converts stored JSON back into dicts and lists."},
  {s:4,t:"Dates, time & schedules",m:30,i:"The `datetime` module handles calendars properly: today's date, differences between dates, and formatting for humans. Subtracting two dates gives a `timedelta` whose `.days` tells you exactly how long you have — perfect for study plans and deadlines.",p:["`date.today()` gives the current date","Subtract dates to get a timedelta; read `.days`","`strftime` formats dates like '15 Dec 2026'"],c:`from datetime import date, timedelta

today = date.today()
exam = today + timedelta(days=30)
print("Today:", today.strftime("%d %b %Y"))
print("Exam:", exam.strftime("%d %b %Y"))
print("Days left:", (exam - today).days)`,task:"Set a goal date 45 days from today. Print both dates formatted, and the days remaining.",q:"What does subtracting two dates give?",o:["A string","A timedelta","An error"],a:1,why:"The difference is a timedelta object with a days attribute."},
  {s:4,t:"Automating files & folders",m:35,i:"Python's quiet superpower is automating boring computer work: listing folders, renaming batches of files, sorting downloads by type. The `pathlib` module makes paths clean and safe across Windows, Mac and Linux.",p:["`Path(\"folder\").iterdir()` lists everything inside","`.suffix` gives the extension, like `.jpg`","Always print what you would change before changing it"],c:`from pathlib import Path

folder = Path("downloads")
counts = {}

for item in folder.iterdir():
    if item.is_file():
        ext = item.suffix.lower()
        counts[ext] = counts.get(ext, 0) + 1

for ext, total in counts.items():
    print(ext, total)`,task:"Create a test folder with a few files of different types. Write code that counts files by extension.",q:"Why print before renaming files in bulk?",o:["It looks professional","To verify the plan before making irreversible changes","Python requires it"],a:1,why:"A dry run prevents expensive mistakes on real files."},
  {s:4,t:"Talking to APIs",m:40,i:"An API lets your program ask another service for live data — weather, exchange rates, quotes. With the built-in `urllib` you can send a request and receive JSON, then read it with the skills from the JSON lesson. Networks fail, so wrap requests in try/except.",p:["A GET request asks a URL for data","Responses usually arrive as JSON text to parse","Always handle failure: no internet, bad URL, server error"],c:`import json
import urllib.request

url = "https://api.example.com/quote"

try:
    with urllib.request.urlopen(url, timeout=10) as response:
        data = json.loads(response.read())
    print(data["text"])
except Exception:
    print("Could not fetch data. Check your connection.")`,task:"Find a free public API, fetch one response, and print two fields from the JSON. Then break the URL once to see your error message work.",q:"Why wrap API calls in try/except?",o:["It speeds up the network","Requests can fail for many reasons","APIs require it"],a:1,why:"Connections drop and servers error; your program should cope."},
  {s:4,t:"Your next steps after Python",m:20,i:"You now hold real Python: data, functions, files, objects, JSON, automation and APIs. From here, deepen one direction at a time — web back-ends, data analysis, or automation for clients. Keep building weekly; skills grow by shipping, not by collecting courses.",p:["Web direction: learn a framework like Flask or Django","Data direction: spreadsheets, then pandas and charts","Automation direction: solve one boring task every week"],c:`Your royal road continues:
- Websites   -> Flask, then Django
- Data       -> CSV files, pandas, charts
- Freelancing-> automation scripts for clients
- University -> Java, our third DevRoyal path, now live

Rule: one new thing, built weekly.`,task:"Write your next 4-week plan: one direction, one small project per week, and one person to show your work to.",q:"What grows Python skills fastest now?",o:["Re-reading lessons","Building and shipping small projects weekly","Waiting for the perfect course"],a:1,why:"Regular building turns knowledge into proven ability."}
  ];

  /* ---------- Java path data ---------- */
  var JAVA_STAGES=[
    {title:"Java Foundations",sub:"Your first programs, variables and text",weeks:"Week 1–2",
     desc:"Meet Java, the language behind Android apps, banking systems and university computer science. Set up your tools, write your first program, store values in typed variables, work with text and ask the user questions.",
     outcome:"You can write, compile and run small Java programs that take input and print clear answers.",
     lessons:["What Java is & your first program","Variables & primitive types","Numbers, maths & casting","Strings & String methods","Input with Scanner","Compile, run & fix errors"],
     project:"Royal intro card",projectNote:"A console program that asks your name, city and goal, then prints a neat royal intro card about you."},
    {title:"Decisions & Loops",sub:"Programs that choose and repeat",weeks:"Week 3–4",
     desc:"Teach your programs to decide with if statements and switch, and to repeat work with while and for loops. This is where code starts to feel alive — games, checks and counters all live here.",
     outcome:"You can build programs that react to different situations and repeat tasks without copy-pasting.",
     lessons:["Booleans & comparisons","Making decisions: if, else & switch","Logical operators: &&, ||, !","While & do-while loops","For loops & counting","Break, continue & nested loops"],
     project:"Number guessing game",projectNote:"The computer picks a secret number; the player guesses with higher/lower hints until they win."},
    {title:"Arrays & Methods",sub:"Collections of data and reusable code",weeks:"Week 5–6",
     desc:"Real programs hold collections: marks, names, prices. Learn arrays, searching and sorting, two-dimensional grids, and methods — named blocks of code you write once and call whenever you need them.",
     outcome:"You can store and analyse collections of data, and organise code into clean reusable methods.",
     lessons:["Arrays: fixed-size collections","Looping, searching & sorting arrays","Two-dimensional arrays","Writing your own methods","Parameters, return & overloading","ArrayList: lists that grow"],
     project:"Student marks manager",projectNote:"Store students and marks in lists, then print the class average, the topper and a pass/fail report."},
    {title:"Object-Oriented Java",sub:"Classes, objects and design",weeks:"Week 7–8",
     desc:"Java's great strength is object-oriented thinking: model the real world with classes and objects. Learn constructors, encapsulation, inheritance, polymorphism and interfaces — the heart of Java and of university CS.",
     outcome:"You can design programs as cooperating objects, the way professional Java software is built.",
     lessons:["Classes & objects","Constructors & the this keyword","Encapsulation: private, getters, setters","Inheritance: extends & super","Polymorphism & overriding","Interfaces & abstract classes"],
     project:"Royal bank account",projectNote:"A BankAccount class with deposit, withdraw and balance checks, plus a savings account that earns interest."},
    {title:"Real-World Java",sub:"Exceptions, collections, files & next steps",weeks:"Week 9–10",
     desc:"Step into the Java people use at work: handling errors safely, powerful collections like HashMap, saving data to files, organising a project into packages, and testing your code like a professional.",
     outcome:"You can build a complete, useful Java application and know exactly what to learn next.",
     lessons:["Exceptions: try, catch & finally","Collections: HashMap & HashSet","Reading & writing files","Packages & organising a project","Testing & debugging like a pro","Your next steps after Java"],
     project:"Royal task manager",projectNote:"A complete console app: add, list, complete and delete tasks, saved safely in a file between runs."}
  ];

  var JAVA_LESSONS=[
  /* Stage 1 · Java Foundations */
  {s:0,t:"What Java is & your first program",m:20,i:"Java is a programming language built on one famous idea: write once, run anywhere. Your code is compiled into bytecode, and the Java Virtual Machine (JVM) runs that bytecode on Windows, Mac, Linux or Android. Every Java program lives inside a class, and execution starts in the `main` method.",p:["Install a JDK (Java Development Kit), then write code in any editor like VS Code","The file name must match the public class name: `Main.java` holds `class Main`","`System.out.println()` prints a line; every statement ends with a semicolon"],c:`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, I am learning Java");
        System.out.println("DevRoyal");
        System.out.println(2 + 3);
    }
}`,task:"Create Main.java. Print your name, your city and one goal for this year, each on its own line. Compile with javac Main.java and run with java Main.",q:"Where does a Java program start running?",o:["The first line of the file","The main method","The class name"],a:1,why:"The JVM looks for public static void main and starts there."},
  {s:0,t:"Variables & primitive types",m:25,i:"Java is strongly typed: every variable declares what kind of value it holds, and the compiler checks you. The everyday primitive types are `int` for whole numbers, `double` for decimals, `boolean` for true/false, and `char` for a single character. Text uses the `String` class.",p:["Declare with type first: `int age = 21;`","`final` makes a constant that can never change","Names use camelCase: `studentName`, `totalMarks`"],c:`String name = "Ayesha";
int age = 21;
double height = 5.4;
boolean isStudent = true;
final int MAX_MARKS = 100;

System.out.println(name + " is " + age);`,task:"Make variables for your name, age, height and whether you are a student. Print them all in one sentence.",q:"Which type stores a whole number like 42?",o:["double","int","boolean"],a:1,why:"int holds whole numbers; double is for decimals."},
  {s:0,t:"Numbers, maths & casting",m:30,i:"Java does maths with `+ - * /` and `%` for the remainder. Beware: dividing two ints gives an int, so `7 / 2` is 3, not 3.5. Casting converts one type to another — `(double) 7 / 2` gives 3.5. The `Math` class adds powers, roots and rounding.",p:["`%` (modulo) gives the remainder — perfect for even/odd checks","Int division drops the fraction; cast to double to keep it","`Math.pow`, `Math.sqrt`, `Math.max` are built in"],c:`int price = 450;
int quantity = 3;
System.out.println(price * quantity);   // 1350
System.out.println(7 / 2);              // 3
System.out.println((double) 7 / 2);     // 3.5
System.out.println(17 % 5);             // 2
System.out.println(Math.pow(2, 3));     // 8.0`,task:"A shop sells notebooks at Rs 120. Print the cost of 7, the change from Rs 1000, and whether 7 is odd using %.",q:"What is 7 / 2 in Java when both are ints?",o:["3.5","3","4"],a:1,why:"Integer division drops the fraction, giving 3."},
  {s:0,t:"Strings & String methods",m:30,i:"A `String` is text, and it comes with powerful methods: `length()`, `toUpperCase()`, `trim()`, `contains()` and `substring()`. Join text with `+`. Strings never change in place — methods return a new string, so always store the result if you need it.",p:["Compare strings with `.equals()`, never with `==`","`substring(0, 3)` takes characters from index 0 up to 3","Indexes start at 0; `charAt(0)` is the first letter"],c:`String name = "  bilal khan  ";
String clean = name.trim();
System.out.println(clean.toUpperCase());
System.out.println(clean.length());
System.out.println(clean.contains("khan"));
System.out.println("Hello, " + clean + "!");`,task:"Store your full name with extra spaces. Print it trimmed, in upper case, its length, and your first initial.",q:"How do you correctly compare two strings?",o:["name == other","name.equals(other)","name = other"],a:1,why:"equals compares the text; == compares memory references."},
  {s:0,t:"Input with Scanner",m:25,i:"Programs become useful when they ask questions. The `Scanner` class reads keyboard input: `nextLine()` for text, `nextInt()` for whole numbers, `nextDouble()` for decimals. Import it once at the top with `import java.util.Scanner;`.",p:["Create one Scanner: `Scanner input = new Scanner(System.in);`","After `nextInt()`, call `nextLine()` once to clear the leftover Enter","Always prompt the user before reading, so they know what to type"],c:`import java.util.Scanner;

Scanner input = new Scanner(System.in);
System.out.printf("Your name: ");
String name = input.nextLine();
System.out.printf("Your age: ");
int age = input.nextInt();
System.out.println(name + ", next year you will be " + (age + 1));`,task:"Ask for a product name, its price and quantity. Print the total bill in a neat sentence.",q:"Which Scanner method reads a whole line of text?",o:["nextInt()","nextLine()","nextDouble()"],a:1,why:"nextLine reads everything up to the Enter key as a String."},
  {s:0,t:"Compile, run & fix errors",m:25,i:"Java has two steps: `javac` compiles your `.java` file into `.class` bytecode, and `java` runs it. Compiler errors point at a line and describe the problem — read them calmly. The classics are a missing semicolon, a misspelled variable, and mismatched braces.",p:["Compile: `javac Main.java` — run: `java Main`","Fix the first error first; later errors often disappear with it","Indentation and matching braces make structure visible"],c:`// javac Main.java   -> creates Main.class
// java Main         -> runs the program

public class Main {
    public static void main(String[] args) {
        int marks = 90;
        System.out.println("Marks: " + marks);
    }
}`,task:"Deliberately remove a semicolon, compile, and read the error. Note the line number, then fix it and run successfully.",q:"What does javac do?",o:["Runs the program","Compiles .java into bytecode","Deletes old files"],a:1,why:"javac compiles source code into .class bytecode for the JVM."},
  /* Stage 2 · Decisions & Loops */
  {s:1,t:"Booleans & comparisons",m:25,i:"A `boolean` is simply `true` or `false` — the answer to a yes/no question. Comparison operators ask those questions: `==` equal, `!=` not equal, and `<`, `>`, `<=`, `>=` for size. Note that `=` assigns while `==` compares; mixing them is the classic beginner bug.",p:["`==` compares, `=` assigns — never confuse them","Comparisons produce boolean values you can store","For strings, always compare with `.equals()`"],c:`int marks = 72;
boolean passed = marks >= 50;
System.out.println("Passed: " + passed);
System.out.println(marks == 100);   // false
System.out.println(marks != 100);   // true`,task:"Store your age. Print whether you are 18 or older, whether your age equals 21, and whether it is not 21.",q:"What does marks == 100 do?",o:["Sets marks to 100","Checks if marks equals 100","Adds 100 to marks"],a:1,why:"Double equals compares; single equals assigns."},
  {s:1,t:"Making decisions: if, else & switch",m:30,i:"An `if` statement runs its block only when the condition is true. `else if` checks further possibilities in order, and `else` catches everything left. When one value has many named cases, a `switch` reads more clearly than a long if-chain.",p:["Java checks conditions top to bottom and runs the first match","Order matters: put the strictest condition first","In a switch, each case needs a `break` or it falls through"],c:`int marks = 72;
if (marks >= 80) {
    System.out.println("Grade A");
} else if (marks >= 60) {
    System.out.println("Grade B");
} else if (marks >= 50) {
    System.out.println("Grade C");
} else {
    System.out.println("Fail");
}`,task:"Ask the user for marks and print a grade: A for 80+, B for 60+, C for 50+, otherwise Fail.",q:"In an if / else-if chain, how many blocks run?",o:["All of them","Only the first matching one","None"],a:1,why:"Java runs the first true branch and skips the rest."},
  {s:1,t:"Logical operators: &&, ||, !",m:25,i:"Combine conditions with `&&` (and — both must be true), `||` (or — at least one true) and `!` (not — flips the value). Java short-circuits: if the first part of `&&` is false, it never checks the second, which protects you from errors.",p:["`&&` needs both sides true; `||` needs just one","`!` flips true to false and false to true","Use brackets to make mixed conditions readable"],c:`int age = 20;
boolean hasId = true;
if (age >= 18 && hasId) {
    System.out.println("Entry allowed");
}
boolean isWeekend = false;
if (isWeekend || age < 18) {
    System.out.println("Discount day");
}
System.out.println(!hasId);   // false`,task:"A student passes if marks are 50+ AND attendance is 75%+. Print the result for three different students.",q:"When is A && B true?",o:["When either is true","Only when both are true","Never"],a:1,why:"AND requires both conditions to be true."},
  {s:1,t:"While & do-while loops",m:30,i:"A `while` loop repeats its block as long as the condition stays true — perfect when you do not know in advance how many rounds you need. A `do-while` runs the block once first, then checks, which suits menus that must show at least once.",p:["Something inside the loop must move the condition toward false","`do-while` guarantees at least one run","A condition that never turns false loops forever"],c:`int count = 1;
while (count <= 5) {
    System.out.println("Round " + count);
    count++;
}

int guess;
do {
    guess = 7;   // imagine reading input here
} while (guess != 7);`,task:"Print the numbers from 10 down to 1 with a while loop, then print 'Blast off'.",q:"What is special about do-while?",o:["It never runs","It runs at least once","It needs no condition"],a:1,why:"do-while checks the condition after the first run."},
  {s:1,t:"For loops & counting",m:30,i:"When you know how many times to repeat, the `for` loop packs start, condition and step into one line: `for (int i = 0; i < 5; i++)`. It is the workhorse for counting, tables and walking through arrays.",p:["Three parts: start; condition; step","`i++` adds 1 after each round","Counting from 0 suits arrays; from 1 suits people"],c:`for (int i = 1; i <= 5; i++) {
    System.out.println("7 x " + i + " = " + (7 * i));
}

int total = 0;
for (int n = 1; n <= 100; n++) {
    total += n;
}
System.out.println("Sum 1..100 = " + total);`,task:"Print the multiplication table of 9 up to 10, then the sum of all even numbers from 2 to 50.",q:"In for (int i = 0; i < 5; i++), how many rounds run?",o:["4","5","6"],a:1,why:"i takes 0,1,2,3,4 — five rounds."},
  {s:1,t:"Break, continue & nested loops",m:30,i:"`break` leaves a loop immediately; `continue` skips to the next round. A loop inside a loop is nested — the inner loop completes fully for every single outer round, which is how grids and patterns are printed.",p:["`break` exits; `continue` skips one round","Nested loops multiply: 3 outer x 4 inner = 12 runs","Name your loop variables clearly: row and col"],c:`for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= row; col++) {
        System.out.printf("* ");
    }
    System.out.println();
}
// *
// * *
// * * *`,task:"Print a 5x5 square of stars with nested loops. Then print numbers 1 to 20, skipping multiples of 3 with continue.",q:"What does continue do inside a loop?",o:["Ends the loop","Skips to the next round","Restarts the program"],a:1,why:"continue jumps straight to the next iteration."},
  /* Stage 3 · Arrays & Methods */
  {s:2,t:"Arrays: fixed-size collections",m:30,i:"An array holds many values of one type in order: `int[] marks = {80, 65, 90};`. Items are reached by index starting at 0, and `marks.length` tells you how many there are. The size is fixed when created — for growing lists, ArrayList comes later.",p:["Indexes run from 0 to `length - 1`","Going past the end throws ArrayIndexOutOfBoundsException","Declare with brackets: `String[] names`"],c:`int[] marks = {80, 65, 90, 72};
System.out.println(marks[0]);        // 80
System.out.println(marks.length);    // 4
marks[1] = 70;
System.out.println(marks[1]);        // 70

String[] subjects = {"Java", "Python", "Web"};
System.out.println(subjects[2]);     // Web`,task:"Make an array of five foods. Print the first, the last (using length), and the count.",q:"What is the last valid index of an array of length 4?",o:["4","3","0"],a:1,why:"Indexes start at 0, so length 4 means indexes 0 to 3."},
  {s:2,t:"Looping, searching & sorting arrays",m:35,i:"Most array work is a loop in disguise: totals, averages, highest, lowest. The enhanced for loop, `for (int m : marks)`, reads each value cleanly. `Arrays.sort()` orders an array, and `Arrays.toString()` prints it readably.",p:["Enhanced for: `for (int m : marks)` visits every value","Track a best-so-far variable to find max or min","Import `java.util.Arrays` for sort and toString"],c:`import java.util.Arrays;

int[] marks = {80, 65, 90, 72};
int total = 0;
int highest = marks[0];
for (int m : marks) {
    total += m;
    if (m > highest) highest = m;
}
System.out.println("Average: " + (double) total / marks.length);
System.out.println("Highest: " + highest);
Arrays.sort(marks);
System.out.println(Arrays.toString(marks));`,task:"Given prices {250, 499, 120, 899, 350}, print the total, the cheapest, the most expensive, and the sorted list.",q:"What does the enhanced for loop give you each round?",o:["The index","The value itself","The length"],a:1,why:"for (int m : marks) hands you each value directly."},
  {s:2,t:"Two-dimensional arrays",m:30,i:"A 2D array is a grid: rows and columns, like a seating plan or a marks sheet. `int[][] grid = new int[3][4];` makes 3 rows of 4. Reach a cell with two indexes, `grid[row][col]`, and walk it with nested loops.",p:["First index is the row, second is the column","`grid.length` is rows; `grid[0].length` is columns","Nested loops visit every cell exactly once"],c:`int[][] marks = {
    {80, 90, 70},
    {65, 75, 85}
};
for (int row = 0; row < marks.length; row++) {
    int sum = 0;
    for (int col = 0; col < marks[row].length; col++) {
        sum += marks[row][col];
    }
    System.out.println("Student " + (row + 1) + " total: " + sum);
}`,task:"Build a 3x3 grid of your choice. Print it as a table, then print the sum of each row.",q:"In grid[1][2], what do the numbers mean?",o:["Column 1, row 2","Row 1, column 2","Two separate arrays"],a:1,why:"The first index selects the row, the second the column."},
  {s:2,t:"Writing your own methods",m:30,i:"A method is a named block of code you write once and call whenever needed. It keeps `main` short and readable, and a fix in one place fixes every call. A method that only does an action returns `void`; one that produces a value declares its return type.",p:["Define once, call many times: `greet();`","`static` lets main call it directly for now","One method, one job — name it with a verb"],c:`public class Main {
    static void greet() {
        System.out.println("Assalam-o-Alaikum, royal learner!");
    }

    public static void main(String[] args) {
        greet();
        greet();
    }
}`,task:"Write a method printLine() that prints a row of dashes, and a method showTitle() that uses it above and below a title.",q:"What does a void method return?",o:["Zero","Nothing","A string"],a:1,why:"void means the method performs an action and returns no value."},
  {s:2,t:"Parameters, return & overloading",m:35,i:"Parameters let a method receive values; `return` sends a result back. Together they turn methods into reusable tools: `add(3, 4)` returns 7 wherever you call it. Overloading means several methods share a name but take different parameters — Java picks by the arguments.",p:["The return type must match the returned value","Arguments fill parameters in order","Overloaded methods differ by parameter list, not return type"],c:`static int add(int a, int b) {
    return a + b;
}
static double add(double a, double b) {
    return a + b;
}
static String grade(int marks) {
    if (marks >= 80) return "A";
    if (marks >= 60) return "B";
    return "C";
}
// add(3, 4) -> 7   add(2.5, 1.5) -> 4.0   grade(85) -> "A"`,task:"Write area(length, width) returning the area, and isEven(n) returning true or false. Test both from main.",q:"What makes two methods overloads of each other?",o:["Same name, different parameters","Same return type","Same body"],a:0,why:"Overloading is same name with a different parameter list."},
  {s:2,t:"ArrayList: lists that grow",m:35,i:"`ArrayList` is an array that grows and shrinks as you add and remove items — the collection you will use most. It stores objects, so numbers use wrapper types: `ArrayList<Integer>`. Methods include `add`, `get`, `remove`, `size` and `contains`.",p:["Import `java.util.ArrayList`; declare `ArrayList<String> names`","Use `Integer` and `Double`, not int and double, inside <>","`size()` counts items; `get(i)` reads by index"],c:`import java.util.ArrayList;

ArrayList<String> subjects = new ArrayList<>();
subjects.add("Java");
subjects.add("Python");
subjects.add("Web Development");
System.out.println(subjects.size());       // 3
System.out.println(subjects.get(0));       // Java
subjects.remove("Python");
System.out.println(subjects.contains("Java"));  // true`,task:"Build an ArrayList of five tasks. Add one, remove one, then print the list numbered with a loop.",q:"Why ArrayList<Integer> instead of ArrayList<int>?",o:["It looks nicer","Collections store objects, so wrapper types are used","int is not allowed in Java"],a:1,why:"Generics need object types; Integer wraps int."},
  /* Stage 4 · Object-Oriented Java */
  {s:3,t:"Classes & objects",m:35,i:"A class is a blueprint; an object is a thing built from it. The class `Student` describes fields (name, marks) and methods (showResult). Each `new Student()` creates a separate object with its own values — this is the heart of Java.",p:["Fields store data; methods define behaviour","`new` creates an object; the dot reaches its members","Many objects can come from one class"],c:`class Student {
    String name;
    int marks;

    void showResult() {
        System.out.println(name + ": " + marks);
    }
}

// in main:
Student s1 = new Student();
s1.name = "Ayesha";
s1.marks = 92;
s1.showResult();          // Ayesha: 92`,task:"Create a Book class with title, author and pages, plus a method that prints a one-line summary. Make two books.",q:"What is an object?",o:["A blueprint","An instance built from a class","A type of loop"],a:1,why:"The class is the blueprint; objects are the things built from it."},
  {s:3,t:"Constructors & the this keyword",m:30,i:"A constructor runs automatically when an object is created, so every object starts life valid and complete. It shares the class name and has no return type. Inside it, `this.name` means the object's field, distinguishing it from the parameter `name`.",p:["Constructor name equals class name; no return type","`this.field` refers to the object's own field","You can overload constructors for different starting values"],c:`class Student {
    String name;
    int marks;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }
}

// in main:
Student s1 = new Student("Ayesha", 92);
Student s2 = new Student("Bilal", 75);`,task:"Give your Book class a constructor taking title, author and pages. Create three books in one line each.",q:"When does a constructor run?",o:["When the program ends","When an object is created with new","Only when called by name"],a:1,why:"new triggers the constructor to set up the object."},
  {s:3,t:"Encapsulation: private, getters, setters",m:35,i:"Encapsulation hides an object's inner data behind `private` fields and controlled doors: getters to read, setters to change with checks. A bank balance nobody can set to -5000 is encapsulation doing its job — the object protects its own rules.",p:["Make fields `private`; expose `public` getters and setters","Setters can reject invalid values","This is how real Java classes are written"],c:`class BankAccount {
    private double balance;

    public double getBalance() {
        return balance;
    }
    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }
    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            return true;
        }
        return false;
    }
}`,task:"Create a Student class with private marks. The setter should accept only 0 to 100. Test it with a valid and an invalid value.",q:"Why make fields private?",o:["To type more code","So outside code cannot break the object's rules","Private fields run faster"],a:1,why:"Encapsulation forces changes through checked methods."},
  {s:3,t:"Inheritance: extends & super",m:35,i:"Inheritance lets a class reuse and extend another: `class SavingsAccount extends BankAccount` inherits its fields and methods, then adds its own. `super(...)` calls the parent constructor. Use inheritance for a genuine is-a relationship, not just to borrow code.",p:["`extends` inherits fields and methods from the parent","`super(...)` must be the first line of the child constructor","A child is-a parent: a SavingsAccount is a BankAccount"],c:`class Animal {
    String name;
    Animal(String name) { this.name = name; }
    void speak() { System.out.println(name + " makes a sound"); }
}
class Cat extends Animal {
    Cat(String name) { super(name); }
    @Override
    void speak() { System.out.println(name + " says meow"); }
}`,task:"Make a Vehicle class with brand and a start() method. Extend it with Car adding doors, and override start() with a car-specific message.",q:"What does super(name) do in a child constructor?",o:["Creates a second object","Calls the parent constructor","Deletes the parent"],a:1,why:"super(...) runs the parent class constructor first."},
  {s:3,t:"Polymorphism & overriding",m:35,i:"Polymorphism means one reference, many forms: an `Animal` variable can hold a `Cat` or a `Dog`, and calling `speak()` runs the right version automatically. Overriding — redefining a parent method in the child, marked `@Override` — is what makes this work.",p:["The object's real type decides which override runs","`@Override` makes the compiler check your spelling","A list of the parent type can hold many child types"],c:`Animal[] animals = { new Cat("Mano"), new Dog("Sheru") };
for (Animal a : animals) {
    a.speak();   // each animal speaks its own way
}

// Mano says meow
// Sheru says woof`,task:"Create Shape with area() returning 0, then Circle and Rectangle overriding it. Store both in a Shape array and print each area.",q:"In polymorphism, which method version runs?",o:["The reference type's version","The actual object's version","The first one defined"],a:1,why:"Java chooses based on the real object at runtime."},
  {s:3,t:"Interfaces & abstract classes",m:35,i:"An interface is a contract: it lists methods a class promises to provide, without saying how. A class `implements` the contract. An abstract class is a half-finished parent that cannot be instantiated. Interfaces are how Java achieves flexible, loosely-coupled design.",p:["Interface methods are promises; implementing classes keep them","A class can implement many interfaces, but extend one class","`abstract` classes cannot be created with new"],c:`interface Payable {
    double calculatePay();
}
class Employee implements Payable {
    private double salary;
    Employee(double salary) { this.salary = salary; }
    public double calculatePay() { return salary; }
}
class Freelancer implements Payable {
    private double hours, rate;
    Freelancer(double hours, double rate) {
        this.hours = hours; this.rate = rate;
    }
    public double calculatePay() { return hours * rate; }
}`,task:"Define a Drawable interface with draw(). Implement it in Circle and Square classes that print what they draw.",q:"What is an interface?",o:["A finished class","A contract of methods a class must provide","A type of loop"],a:1,why:"Interfaces declare what must be done, not how."},
  /* Stage 5 · Real-World Java */
  {s:4,t:"Exceptions: try, catch & finally",m:35,i:"Exceptions are Java's way of saying something went wrong — bad input, a missing file, division by zero. Wrap risky code in `try`, handle the failure in `catch`, and put cleanup in `finally`. The program survives instead of crashing.",p:["`try` the risky code, `catch` the specific exception","Catch specific types before general ones","`finally` runs whether or not an error happened"],c:`try {
    int result = 10 / 0;
    System.out.println(result);
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero.");
} finally {
    System.out.println("This always runs.");
}`,task:"Ask the user for a number and divide 100 by it inside try/catch. Test with 4, with 0, and with text instead of a number.",q:"When does the finally block run?",o:["Only after an error","Only after success","Always"],a:2,why:"finally runs in every case — success, error or return."},
  {s:4,t:"Collections: HashMap & HashSet",m:35,i:"Beyond lists, Java offers `HashMap` for key-and-value pairs — like a dictionary — and `HashSet` for unique values with no duplicates. Together with ArrayList, these three collections handle most data problems you will meet.",p:["`map.put(key, value)` stores; `map.get(key)` retrieves","`HashSet` silently ignores duplicates","Loop a map with `for (String k : map.keySet())`"],c:`import java.util.HashMap;
import java.util.HashSet;

HashMap<String, Integer> marks = new HashMap<>();
marks.put("Ayesha", 92);
marks.put("Bilal", 75);
System.out.println(marks.get("Ayesha"));   // 92

HashSet<String> subjects = new HashSet<>();
subjects.add("Java");
subjects.add("Java");   // ignored: already present
System.out.println(subjects.size());       // 1`,task:"Build a HashMap of three products and prices. Print each pair, then the total. Add the same product twice to a HashSet and check its size.",q:"What makes HashSet different from ArrayList?",o:["It is sorted","It stores only unique values","It holds numbers only"],a:1,why:"A set rejects duplicates automatically."},
  {s:4,t:"Reading & writing files",m:40,i:"Files let data survive after the program closes. `Files.writeString` and `Files.readString` handle simple cases in one line each, and `Files.readAllLines` gives you every line as a list. File work can fail, so it lives inside try/catch.",p:["Import `java.nio.file.Files` and `java.nio.file.Path`","Writing replaces the file; appending needs an option","Always handle IOException with try/catch"],c:`import java.nio.file.Files;
import java.nio.file.Path;
import java.io.IOException;
import java.util.List;

try {
    Path file = Path.of("tasks.txt");
    Files.writeString(file, "Learn Java\\nBuild project\\n");
    List<String> lines = Files.readAllLines(file);
    for (String line : lines) {
        System.out.println("- " + line);
    }
} catch (IOException e) {
    System.out.println("File problem: " + e.getMessage());
}`,task:"Save your name, goal and today's date to profile.txt, then read it back and print each line numbered.",q:"Why must file code sit in try/catch?",o:["Files are slow","File operations can fail with IOException","Java requires it for all code"],a:1,why:"Missing files and permission errors must be handled."},
  {s:4,t:"Packages & organising a project",m:30,i:"Real projects split code into packages — folders with matching `package` declarations, like `com.devroyal.tasks`. One public class per file, file name matching the class. Build tools like Maven and Gradle then manage libraries and compiling for you.",p:["Package name mirrors the folder path","One public class per file, named after the file","Maven and Gradle are the standard build tools"],c:`// File: src/com/devroyal/tasks/Task.java
package com.devroyal.tasks;

public class Task {
    private String title;
    private boolean done;

    public Task(String title) { this.title = title; }
    public void complete() { done = true; }
    public String toString() {
        return (done ? "[x] " : "[ ] ") + title;
    }
}`,task:"Sketch a folder structure for a task-manager project with three classes. Write the package line and class skeleton for each.",q:"What does a package do?",o:["Speeds up the JVM","Organises classes into named groups matching folders","Encrypts the code"],a:1,why:"Packages namespace and organise larger projects."},
  {s:4,t:"Testing & debugging like a pro",m:35,i:"Professionals test as they build. Start simple: small checks in main that print PASS or FAIL, then graduate to JUnit, Java's standard testing framework. For debugging, print values step by step, read stack traces from the top, and use your editor's breakpoints.",p:["A test states input, expected output, and checks reality","The top line of a stack trace is where it broke","Breakpoints pause the program so you can inspect values"],c:`static int add(int a, int b) { return a + b; }

// simple checks in main:
System.out.println(add(2, 3) == 5 ? "PASS" : "FAIL");
System.out.println(add(-1, 1) == 0 ? "PASS" : "FAIL");
System.out.println(add(0, 0) == 0 ? "PASS" : "FAIL");
// Later: the same checks as JUnit tests,
// run automatically on every change.`,task:"Write a grade(marks) method and five PASS/FAIL checks covering A, B, C, Fail and a boundary value like exactly 80.",q:"What does a good test check?",o:["That code looks neat","Expected output against actual output","How fast you typed"],a:1,why:"Tests compare what should happen with what does."},
  {s:4,t:"Your next steps after Java",m:20,i:"You now hold real Java: foundations, decisions, loops, arrays, methods, objects, inheritance, interfaces, exceptions, collections and files. From here, deepen one direction at a time — back-end development, Android, or data structures for interviews. Keep building weekly; skills grow by shipping, not by collecting courses.",p:["Back-end direction: Spring Boot and databases","Android direction: Android Studio and app basics","University and interviews: data structures and algorithms"],c:`Your royal road continues:
- Back-end    -> Spring Boot, REST APIs, SQL
- Android     -> Android Studio, first app
- Interviews  -> data structures & algorithms
- Freelancing -> Java tools for clients

Rule: one new thing, built weekly.`,task:"Write your next 4-week plan: one direction, one small project per week, and one person to show your work to.",q:"What grows Java skills fastest now?",o:["Re-reading lessons","Building and shipping small projects weekly","Waiting for the perfect course"],a:1,why:"Regular building turns knowledge into proven ability."}
  ];


  /* ---------- Freelancing path (original DevRoyal lessons) ---------- */
  var FREE_STAGES=[{"title": "Start Right", "sub": "Skill, client, price and routine", "weeks": "Week 1–2", "desc": "Freelancing is a small business built on a skill. Choose one service, know your first client, price honestly, and set up tools and a weekly routine that fits around your studies.", "outcome": "You have one clear service, a realistic first client in mind, and a routine you can repeat.", "project": "Freelancer starter plan", "projectNote": "One page: your service, ideal client, first prices, tools and weekly routine — ready to show a mentor.", "lessons": ["What freelancing really is", "Choose one skill to sell first", "Know your ideal first client", "Set your first prices honestly", "Tools and workspace setup", "Time, goals and a weekly routine"]}, {"title": "Build Proof", "sub": "Portfolio, profile and packages", "weeks": "Week 3–4", "desc": "Clients hire proof, not promises. Build finished samples, write a clear profile, design service packages, and collect honest trust signals that make you safe to hire.", "outcome": "You have a portfolio and profile that clearly show what you do and for whom.", "project": "Portfolio + profile pack", "projectNote": "Two finished samples, a profile headline and bio, and three service packages — presented like a real freelancer.", "lessons": ["A portfolio that proves your skill", "Create sample projects clients understand", "Write your profile headline and bio", "Service packages clients can choose", "Testimonials and trust signals", "Personal brand basics"]}, {"title": "Find Clients", "sub": "Marketplaces, proposals and safety", "weeks": "Week 5–6", "desc": "Learn how marketplaces work, choose good jobs, write proposals that get replies, ask the right questions — and spot scams before they cost you anything.", "outcome": "You can find suitable jobs and write personal, professional proposals with confidence.", "project": "Five tailored proposals", "projectNote": "A practice set of five real-style proposals for five different clients, each personal and specific.", "lessons": ["How online marketplaces work", "Search and choose good jobs", "Write proposals that get replies", "Talk to clients: discovery questions", "Handle rejection and follow up politely", "Avoid scams and unsafe clients"]}, {"title": "Deliver Like a Professional", "sub": "Scope, updates, revisions, payment", "weeks": "Week 7–8", "desc": "Delivery is where reputations are made: agree scope in writing, update clients before they ask, handle revisions calmly, hand over cleanly, and get paid safely.", "outcome": "You can run a client project from agreement to payment without chaos.", "project": "Client delivery kit", "projectNote": "Your complete template set: agreement, updates, revision reply, handover note and payments record.", "lessons": ["Agree scope, price and deadline in writing", "Milestones and progress updates", "Revisions without chaos", "Files, handover and documentation", "Ask for reviews and referrals", "Get paid safely and keep records"]}, {"title": "Grow Safely", "sub": "Prices, retainers, money and balance", "weeks": "Week 9–10", "desc": "Grow on proof, not hope: raise prices as reviews grow, keep repeat clients, manage money responsibly, protect your time, and plan your next ninety days.", "outcome": "You have a realistic growth plan that protects your studies, health and income.", "project": "90-day growth plan", "projectNote": "Three monthly goals with weekly actions, price-rise triggers and a Sunday review habit.", "lessons": ["Raise prices with proof", "Repeat clients and retainers", "Manage money and records responsibly", "Boundaries and avoiding burnout", "Learn the next skill strategically", "Your 90-day growth plan"]}];
  var FREE_LESSONS=[{"s": 0, "t": "What freelancing really is", "m": 20, "i": "Freelancing means selling a skill directly to clients, project by project, instead of working for one employer. You choose your services and clients, but you also handle finding work, communication, deadlines and money yourself. It is a small business built on a skill — not a shortcut to easy income.", "p": ["You sell a result a client needs, not just your time", "Income varies month to month, especially at the start", "Trust and reliability matter as much as skill"], "c": "Freelancer = skill + business\n\nSkill:      What you can do well\nService:    The clear result you offer\nClient:     The person who needs that result\nBusiness:   Pricing, messages, deadlines, records", "task": "Write one sentence for each line above using a skill you are learning. Example: Skill: HTML and CSS. Service: simple business websites.", "q": "What does a client mainly pay a freelancer for?", "o": ["A clear result they need", "Being online all day", "Having many certificates"], "a": 0, "why": "Clients pay for a useful result delivered reliably."}, {"s": 0, "t": "Choose one skill to sell first", "m": 25, "i": "Beginners often offer everything and convince nobody. Pick one skill you can already do at a basic, honest level — for example simple web pages, Python scripts, or Java assignments support — and make it your first service. You can add more services after your first happy clients.", "p": ["One clear service is easier to explain and price", "Choose a skill you can practise every week", "Honest level: never promise work you cannot deliver"], "c": "My first service\n----------------\nSkill:        Landing pages with HTML and CSS\nFor whom:     Small local businesses\nResult:       One clean page with contact details\nNot yet:      Online shops or complex apps", "task": "Fill in the same four lines for your skill. Be honest in the 'Not yet' line — it protects you and your clients.", "q": "Why start with one service instead of many?", "o": ["It looks more impressive", "It is clearer for clients and easier to deliver well", "Marketplaces require it"], "a": 1, "why": "One clear offer builds proof faster than a long vague list."}, {"s": 0, "t": "Know your ideal first client", "m": 20, "i": "Your first client is probably not a big company. It is more likely a small shop, a student, a tutor, or a local business that needs something simple done well. When you know exactly who you serve, your profile, samples and messages become much stronger.", "p": ["Small clients need simple, clear, affordable results", "Describe the client's problem in their own words", "Avoid clients who ask for free work 'for exposure'"], "c": "Ideal first client\n------------------\nWho:        A small tuition centre\nProblem:    Parents cannot find fees and timings\nMy offer:   One-page website with courses and contact\nSuccess:    Parents message the centre easily", "task": "Write your own ideal-client card. Name the person, their problem, your offer, and what success looks like for them.", "q": "Who is the most realistic first client for a beginner?", "o": ["A large international company", "A small business or individual with a simple need", "Anyone who promises future payment"], "a": 1, "why": "Simple needs from small clients are the best first projects."}, {"s": 0, "t": "Set your first prices honestly", "m": 25, "i": "Price from the work, not from dreams. Estimate the hours, multiply by a modest beginner rate, then check that the total still makes sense for the client. Low first prices are fine for learning, but free work teaches clients to value you at zero — charge something real, even if small.", "p": ["Estimate hours first, then set the price", "Say exactly what is included and what is not", "No honest freelancer can promise fixed income"], "c": "Price worksheet\n---------------\nTask:            5-page business website\nEstimated time:  10 hours\nBeginner rate:   per hour (your choice)\nTotal price:     hours x rate\nIncluded:        5 pages, mobile layout, 2 revisions\nNot included:    Logo design, writing all text", "task": "Price one sample service with this worksheet. Write the included and not-included lines carefully.", "q": "What is the safest way to set a first price?", "o": ["Copy the highest price you saw online", "Estimate hours, use a modest rate, define what is included", "Work free until someone offers money"], "a": 1, "why": "Hours plus clear scope gives a fair, defendable price."}, {"s": 0, "t": "Tools and workspace setup", "m": 20, "i": "You do not need expensive tools to start. You need a reliable computer or phone, internet, a code editor, a way to share files, and one notebook or app where every client task is written down. A simple, organised setup beats fancy tools you never open.", "p": ["Keep client files in named folders, backed up", "Write every promise and deadline in one place", "Use the same email and profile name everywhere"], "c": "My freelancer folder\n--------------------\nClients/\n  01-shop-website/\n    brief.txt      (what the client asked)\n    files/         (work in progress)\n    final/         (delivered files)\n  02-tutor-page/\nMoney/\n  payments.txt     (date, client, amount)", "task": "Create this folder structure on your computer and a payments file. Organisation now prevents panic later.", "q": "What matters most in a beginner workspace?", "o": ["The most expensive software", "Named folders, backups and written deadlines", "A gaming chair"], "a": 1, "why": "Organisation is what clients actually feel as professionalism."}, {"s": 0, "t": "Time, goals and a weekly routine", "m": 20, "i": "Freelancing fits around study only with a routine. Decide your weekly hours honestly, protect class and rest time, and give every week three blocks: learning, building samples, and contacting potential clients. Small steady weeks beat one excited week followed by silence.", "p": ["Plan hours you can repeat every week", "Split time: learn, build proof, find clients", "Rest is part of the plan, not a reward"], "c": "My week (example)\n-----------------\nMon/Wed/Fri:  1 hour skill practice\nTue/Thu:      1 hour portfolio sample\nSaturday:     2 hours proposals and messages\nSunday:       Rest and plan the week\nGoal this month: finish 2 samples, send 10 proposals", "task": "Write your real weekly routine around your classes. Keep the total honest — then keep it for four weeks.", "q": "What makes a routine work for a student freelancer?", "o": ["Working all night before deadlines", "Small hours repeated every week", "Waiting for motivation"], "a": 1, "why": "Consistency builds skill, proof and clients together."}, {"s": 1, "t": "A portfolio that proves your skill", "m": 25, "i": "A portfolio is proof, not decoration. Show a few finished pieces, explain the problem each one solved, and make them easy to open. Three strong samples with clear explanations convince clients more than twenty unfinished screenshots.", "p": ["Show finished work, not plans", "For each piece: problem, your solution, result", "Make every sample open in one click"], "c": "Portfolio piece template\n------------------------\nTitle:    Sunrise Tuition Centre website\nProblem:  Parents could not find fees or timings\nI built:  One-page site, course list, contact button\nTools:    HTML, CSS\nLink:     (live link or clear screenshots)", "task": "Write this template for one piece of your work — or plan the first piece you will build this week.", "q": "What makes a portfolio piece convincing?", "o": ["Many colours and animations", "Problem, solution and a working link", "A long list of tools"], "a": 1, "why": "Clients buy solved problems, so show problem and solution."}, {"s": 1, "t": "Create sample projects clients understand", "m": 30, "i": "No clients yet? Build samples for imaginary but realistic clients: a bakery menu page, a marks calculator, a task manager. Choose samples that look like the paid work you want, finish them completely, and present them exactly as you would deliver to a client.", "p": ["Samples should match the service you sell", "Finish small samples fully instead of starting big ones", "Never present someone else's work as yours"], "c": "Sample project plan\n-------------------\nClient (imaginary):  A small bakery\nDeliverable:         Menu page with prices and order button\nPages/features:      Home, menu, contact\nDeadline I set:      4 days\nDone when:           Works on phone, no broken links", "task": "Plan and start one sample project today. Set your own deadline and treat it like a real client order.", "q": "What is the best sample project for a beginner?", "o": ["A copy of a famous company's website", "A finished, realistic project like the work you want to sell", "An unfinished big app"], "a": 1, "why": "Realistic finished samples prove you can deliver real work."}, {"s": 1, "t": "Write your profile headline and bio", "m": 25, "i": "Your headline should say what you do and for whom, in plain words a client understands in three seconds. Your bio then adds proof: what you have built, how you work, and how you communicate. Avoid empty words like 'expert' and 'best' — show, do not claim.", "p": ["Headline = service + client type", "Bio = proof, process, communication", "Simple English beats impressive-sounding words"], "c": "Headline examples\n-----------------\nWeak:   Expert developer, best quality, cheap price\nStrong: I build simple websites for small businesses\nStrong: Python scripts that automate your daily tasks\n\nBio opening:\nI help small businesses get a clean one-page\nwebsite. See my samples below — each one was\nbuilt to solve a real problem.", "task": "Write three headline options for your service, then a four-line bio using proof and process, not claims.", "q": "Which headline is strongest?", "o": ["Best expert freelancer, hire me", "I build simple websites for small businesses", "Hard worker, available 24/7"], "a": 1, "why": "Service plus client type is instantly clear."}, {"s": 1, "t": "Service packages clients can choose", "m": 25, "i": "Packages make buying easy. Offer two or three clear levels — for example Basic, Standard and Premium — where each level adds something real: more pages, more features, or faster delivery. Every package must list exactly what is included so there are no surprises.", "p": ["Each level must add real value", "List inclusions and delivery time clearly", "Keep the basic package genuinely useful"], "c": "Website packages (example)\n--------------------------\nBasic:     1 page, mobile layout, 3 days\nStandard:  5 pages, contact form, 7 days\nPremium:   5 pages, form, basic SEO setup,\n           1 month small-fix support, 10 days\nAll include: 2 revision rounds", "task": "Design three packages for your service. Check that each level adds something a client would gladly pay for.", "q": "Why do packages help clients?", "o": ["They hide the real price", "They make choices and inclusions clear", "They force clients to buy premium"], "a": 1, "why": "Clear choices build trust and prevent disputes."}, {"s": 1, "t": "Testimonials and trust signals", "m": 20, "i": "Trust signals are small proofs that you are safe to hire: finished samples, honest descriptions, clear prices, fast polite replies, and kind words from people you helped. After every project — even a free sample for a real person — politely ask for a short written review you may show.", "p": ["Ask for a review after delivering good work", "Show real words with the person's permission", "Never invent reviews or ratings"], "c": "Asking for a review (template)\n------------------------------\nAssalamualaikum / Hello [Name],\nThank you for trusting me with [project].\nIf you are happy with the work, a short\nreview in your own words would help me a lot.\nMay I show it in my portfolio?\nThank you!", "task": "Write your own polite review-request message and save it where you keep client templates.", "q": "What is an honest trust signal?", "o": ["Invented five-star reviews", "A real client's words, shown with permission", "Claiming to be an expert"], "a": 1, "why": "Real proof with permission is the only safe trust signal."}, {"s": 1, "t": "Personal brand basics", "m": 20, "i": "Your personal brand is simply what people remember about you: one name, one photo or logo, one clear service, used everywhere. Consistency makes you look established even when you are new, and it helps happy clients find and recommend you again.", "p": ["Same name and picture on every profile", "One clear service message everywhere", "Post your finished work where clients can see it"], "c": "Brand checklist\n---------------\n[ ] One professional name used everywhere\n[ ] Clear photo or simple logo\n[ ] Headline says service + client\n[ ] Portfolio link in every profile\n[ ] One post per finished project", "task": "Complete this checklist for yourself. Fix the weakest item today — usually the headline or portfolio link.", "q": "What is a personal brand for a freelancer?", "o": ["Expensive advertising", "Being remembered clearly and consistently", "A complicated logo"], "a": 1, "why": "Clear and consistent beats fancy and forgettable."}, {"s": 2, "t": "How online marketplaces work", "m": 25, "i": "Online marketplaces connect clients who post jobs or buy services with freelancers who offer them. The platform handles discovery and payments, and takes a fee for it. Your job is to look trustworthy, reply fast, and deliver exactly what your profile promises — ratings then do your marketing for you.", "p": ["Marketplaces sell trust: profiles, reviews, safe payment", "The platform takes a fee from each order", "Early reviews matter more than early income"], "c": "Marketplace basics\n------------------\nClient:     posts a job or buys a service package\nYou:        send a proposal or receive an order\nPlatform:   holds payment safely until delivery\nYou deliver -> client approves -> payment released\nBoth sides leave a review", "task": "Write how money and reviews flow on a marketplace, in your own words. Understanding the flow prevents most beginner mistakes.", "q": "Why do marketplaces hold payment until delivery?", "o": ["To keep your money", "To protect both client and freelancer", "For no reason"], "a": 1, "why": "Held payment protects both sides and builds trust."}, {"s": 2, "t": "Search and choose good jobs", "m": 25, "i": "Not every job deserves a proposal. Choose jobs that match your service, describe the work clearly, and come from clients who communicate politely. Skip vague jobs, impossible deadlines, and anyone asking you to work outside the platform's safe payment system.", "p": ["Match: the job fits your one service", "Clear brief and realistic deadline", "Skip: vague, rude, or off-platform payment requests"], "c": "Job checklist (score each job)\n------------------------------\n[ ] Matches my service\n[ ] Brief explains the result needed\n[ ] Deadline is realistic for me\n[ ] Budget fits my package range\n[ ] Client messages are polite and clear\nSend a proposal only at 4 or 5 ticks.", "task": "Find three example job posts (or imagine three) and score each with this checklist. Practise saying no.", "q": "Which job should you skip?", "o": ["A clear brief matching your service", "A vague job asking for payment outside the platform", "A small job with a realistic deadline"], "a": 1, "why": "Off-platform payment removes your protection — always skip it."}, {"s": 2, "t": "Write proposals that get replies", "m": 30, "i": "A good proposal is short, personal and specific. Start with the client's problem in their words, show one relevant sample, explain your simple plan and timeline, and end with one easy question. Copy-paste proposals that mention nothing about the job are deleted unread.", "p": ["First line: their problem, not your biography", "One relevant sample beats ten links", "End with a question that is easy to answer"], "c": "Proposal template\n-----------------\nHello [Name],\nYou need [their result] for [their business].\nI recently built [similar sample] — here is the link.\nMy plan: [step 1], [step 2], delivered in [days].\nPrice: [amount], including [inclusions].\nOne question: [easy question about their project]?", "task": "Write a full proposal for an imaginary client using this template. Read it aloud — it should sound like a helpful human.", "q": "What should the first line of a proposal mention?", "o": ["Your full life story", "The client's problem", "Your lowest price"], "a": 1, "why": "Clients reply to people who understood their problem."}, {"s": 2, "t": "Talk to clients: discovery questions", "m": 25, "i": "Before quoting, ask questions. What is the goal, who will use it, what content is ready, and what does success look like? Good questions prevent wrong work, show professionalism, and often reveal that the client needs something simpler — or bigger — than they first asked.", "p": ["Ask about goal, users and ready content", "Confirm deadline and who approves the work", "Summarise answers back to the client"], "c": "Discovery questions\n-------------------\n1. What should this project achieve for you?\n2. Who will use it, and on phone or computer?\n3. Is your text/photos ready, or should I help?\n4. When do you need it finished?\n5. Who will check and approve the final work?", "task": "Practise these five questions on an imaginary client and write the summary you would send back.", "q": "Why ask questions before giving a price?", "o": ["To delay the work", "To understand the real need and avoid wrong work", "To look busy"], "a": 1, "why": "Questions first means the price and plan actually fit."}, {"s": 2, "t": "Handle rejection and follow up politely", "m": 20, "i": "Most proposals will not win, especially at the start. That is normal, not failure. Send one polite follow-up after a few days, learn one lesson from each rejection, and keep improving your samples. The freelancers who succeed are usually the ones who simply did not stop.", "p": ["Rejection is normal; track and learn from it", "One polite follow-up, then move on", "Improve samples between proposals"], "c": "Follow-up message (template)\n----------------------------\nHello [Name], just checking in about\n[project]. I am still happy to help, and\nI can start this week if the timing suits you.\nEither way, thank you for your time.", "task": "Write your follow-up message and a simple tracker: date, client, job, reply, lesson learned.", "q": "What is the healthy response to rejection?", "o": ["Stop freelancing", "Learn one lesson and send the next proposal", "Argue with the client"], "a": 1, "why": "Steady learning and steady proposals win eventually."}, {"s": 2, "t": "Avoid scams and unsafe clients", "m": 25, "i": "Scams target new freelancers: clients who ask you to pay a 'fee' to start, move chat and payment off the platform, or send fake payment screenshots. Real clients never ask you to pay them. Keep communication and payment inside the platform's protected system, always.", "p": ["Never pay a client to get work", "Keep payment inside the platform system", "Fake screenshots are not payment — check your balance"], "c": "Red flags — walk away\n---------------------\n- 'Pay a small fee to unlock this job'\n- 'Let us move to private chat and bank transfer'\n- Payment screenshot but balance unchanged\n- Huge pay for tiny work, urgent pressure\n- Asking for your password or bank login", "task": "Write these red flags in your notebook. Decide now, calmly, so pressure later cannot change your mind.", "q": "A client asks you to pay a fee before starting. You should:", "o": ["Pay quickly before the job disappears", "Refuse — real clients never charge freelancers", "Pay half"], "a": 1, "why": "Paying to get work is the oldest freelance scam."}, {"s": 3, "t": "Agree scope, price and deadline in writing", "m": 25, "i": "Before starting, write down exactly what you will deliver, the price, the deadline, and how many revision rounds are included. Send it to the client and wait for a clear 'yes'. This one message prevents most arguments later, because both sides agreed to the same thing.", "p": ["Scope: what is included and excluded", "Price, deadline and revisions in one message", "Start only after the client confirms"], "c": "Agreement message (template)\n----------------------------\nHello [Name], confirming our plan:\nDeliverable: 5-page website (home, about,\n  services, gallery, contact)\nPrice: [amount]   Deadline: [date]\nIncludes: mobile layout, 2 revision rounds\nNot included: logo design, hosting fees\nPlease reply 'confirmed' and I will start.", "task": "Write an agreement message for a sample project. Check every line is specific enough to prevent arguments.", "q": "Why confirm scope in writing before starting?", "o": ["It looks formal", "Both sides agree to the same deliverable, price and deadline", "Clients enjoy long messages"], "a": 1, "why": "Written agreement is your protection and the client's."}, {"s": 3, "t": "Milestones and progress updates", "m": 20, "i": "Silence worries clients more than slow work. Break the project into milestones, show progress at each one, and send short updates even when there is no news: what is done, what is next, and when. Clients who feel informed become clients who recommend you.", "p": ["Split work into visible milestones", "Update before the client has to ask", "Short update: done, next, date"], "c": "Progress update (template)\n--------------------------\nHello [Name], quick update on [project]:\nDone: home and services pages\nNext: gallery page and contact form\nOn track for: [deadline]\nOne thing I need from you: your photos.", "task": "Write a progress update for an imaginary project halfway done, including one thing you need from the client.", "q": "What worries clients most during a project?", "o": ["Short updates", "Silence with no news", "Seeing progress"], "a": 1, "why": "Regular short updates build more trust than speed."}, {"s": 3, "t": "Revisions without chaos", "m": 20, "i": "Revisions are normal — unlimited revisions are not. Agree the number of rounds in advance, ask the client to collect all changes into one list, and confirm each change before making it. New features beyond the agreed scope get a friendly new quote, not silent free work.", "p": ["Agree revision rounds in the scope", "One combined change list per round", "Extra features = new quote, politely explained"], "c": "Revision reply (template)\n-------------------------\nThank you for the feedback. I have noted:\n1. Larger heading on the home page\n2. New phone number in the footer\n3. Add an online booking system (new feature)\nItems 1-2 are included. Item 3 is outside\nour agreed scope — I can add it for [price].\nShall I proceed?", "task": "Practise this reply with three imaginary change requests, one of which is a new feature.", "q": "A client asks for a big new feature mid-project. You should:", "o": ["Add it free and silently", "Explain it is outside scope and quote it politely", "Refuse all changes"], "a": 1, "why": "Friendly boundaries protect the project and the relationship."}, {"s": 3, "t": "Files, handover and documentation", "m": 20, "i": "Delivery is more than sending files. Hand over organised final files, a short guide on how to use or update the work, and a list of any accounts or passwords the client owns. A clean handover is what clients remember — and what makes them return.", "p": ["Final files organised and clearly named", "Short how-to guide in simple English", "Client owns their accounts and passwords"], "c": "Handover note (template)\n------------------------\nHello [Name], your project is complete.\nAttached: final files (folder: final/)\nGuide: how to update text and photos (PDF)\nYour accounts: hosting login is yours —\n  please change the password now.\nSupport: small fixes free for 14 days.", "task": "Write a handover note for a sample project, including what support you will and will not provide.", "q": "What makes a professional handover?", "o": ["Sending one messy zip file", "Organised files, a simple guide, clear support terms", "Keeping the client's passwords"], "a": 1, "why": "Clean handover turns one project into repeat business."}, {"s": 3, "t": "Ask for reviews and referrals", "m": 20, "i": "The best moment to ask for a review is right after a happy delivery. Thank the client, ask for a few honest words, and gently mention that you welcome referrals to others with similar needs. Most freelancers never ask — which is why asking works so well.", "p": ["Ask right after successful delivery", "Make it easy: one short message", "Referrals come from happy, reminded clients"], "c": "Review + referral message\n-------------------------\nHello [Name], thank you for working with me.\nIf you are happy with [project], a short\nreview would mean a lot.\nAnd if you know another [business type]\nwho needs [service], I would be grateful\nfor an introduction.", "task": "Save this message with your templates and personalise the bracketed parts for your service.", "q": "When is the best time to ask for a review?", "o": ["Before starting work", "Right after a happy delivery", "Months later"], "a": 1, "why": "Fresh happiness writes the best reviews."}, {"s": 3, "t": "Get paid safely and keep records", "m": 25, "i": "Use the platform's payment system or another protected method, confirm money has actually arrived before final handover on direct deals, and record every payment: date, client, project, amount. Clean records make taxes, pricing decisions and your own confidence much easier.", "p": ["Protected payment methods only", "Record date, client, project, amount", "Check your balance, not screenshots"], "c": "Payments record (example)\n-------------------------\n2026-01-05 | Sunrise Tuition | Website   | [amount]\n2026-01-20 | City Bakery     | Menu page | [amount]\n2026-02-02 | Sunrise Tuition | Updates   | [amount]\nRule: no final files until payment confirmed\n(on direct deals outside a platform).", "task": "Create your payments record file with these columns, ready for your first real entry.", "q": "What proves you have been paid?", "o": ["A screenshot from the client", "Money visible in your own account balance", "The client's promise"], "a": 1, "why": "Only your own balance is proof of payment."}, {"s": 4, "t": "Raise prices with proof", "m": 20, "i": "Prices rise when proof rises: finished projects, good reviews, faster delivery, and demand you cannot all accept. Raise a little for new clients, keep promises to existing ones, and explain the value you now bring. Charging beginner prices forever is not humility — it is a slow way to quit.", "p": ["Raise after proof: projects, reviews, demand", "Small increases for new clients first", "Explain value, never apologise for price"], "c": "Price-rise plan\n---------------\nNow:        beginner rate, building proof\nAfter 5 happy clients:  +20% for new clients\nAfter 10 + reviews:     package prices reviewed\nAlways:     existing agreed prices honoured", "task": "Write your own price-rise triggers. Base them on proof you can count, not on hope.", "q": "When should you raise prices?", "o": ["On your first day", "After proof: happy clients, reviews and demand", "Never"], "a": 1, "why": "Proof earns higher prices; hope does not."}, {"s": 4, "t": "Repeat clients and retainers", "m": 20, "i": "Finding a new client costs far more effort than serving a happy old one. Stay in touch, suggest useful improvements, and offer simple monthly care packages — updates, backups, small fixes — for a fixed fee. Steady retainer income smooths the freelance rollercoaster.", "p": ["Happy clients are your cheapest marketing", "Monthly care packages = steady income", "Suggest improvements, never pressure"], "c": "Monthly care package (example)\n------------------------------\nFor website clients, per month:\n- Text and photo updates (up to 4)\n- Backup and security check\n- Small fixes within 48 hours\nFixed monthly fee, cancel anytime.", "task": "Design a simple monthly package for your service. Keep it small, clear and easy to say yes to.", "q": "Why are repeat clients valuable?", "o": ["They never ask questions", "They cost less effort to win and trust you already", "They pay double"], "a": 1, "why": "Trust already earned is the cheapest business there is."}, {"s": 4, "t": "Manage money and records responsibly", "m": 25, "i": "Freelance money needs a system: separate records for income and expenses, a savings slice from every payment, and awareness that tax rules differ by country and income level. Keep clean records from day one and, as income grows, ask a local accountant or tax office what applies to you.", "p": ["Record every income and expense", "Save a fixed slice of each payment", "Check your local tax rules as income grows"], "c": "Money system (example)\n----------------------\nEvery payment received:\n  20% -> savings (separate account/envelope)\n  10% -> tools, courses, internet\n  70% -> living and study costs\nRecords: date, client, amount, expenses\nReview the sheet on the 1st of each month.", "task": "Set up your income/expense record and choose your savings percentage. Start with the first payment, however small.", "q": "What should you do as freelance income grows?", "o": ["Hide it and hope", "Keep records and check local tax rules", "Spend it all quickly"], "a": 1, "why": "Clean records and local rules keep growth safe."}, {"s": 4, "t": "Boundaries and avoiding burnout", "m": 20, "i": "Freelancing can quietly eat study, sleep and family time. Set working hours, reply to messages within them, and learn the polite sentence: 'I can start this on Monday.' A rested freelancer delivers better work and stays in business longer than an exhausted one.", "p": ["Fixed working hours, even at home", "Reply within hours; emergencies are rare", "Saying 'not yet' protects quality"], "c": "Boundary messages (templates)\n-----------------------------\nHours:  I reply between 4pm and 9pm,\n        Monday to Saturday.\nBusy:   Thank you — I can start this\n        on [date]. Shall I book you in?\nRest:   Sundays are my offline day;\n        I will reply on Monday.", "task": "Write your working hours and save these three messages, adjusted to your real schedule.", "q": "What protects a student freelancer from burnout?", "o": ["Accepting every job", "Fixed hours and polite boundaries", "Working through the night"], "a": 1, "why": "Boundaries keep both grades and clients safe."}, {"s": 4, "t": "Learn the next skill strategically", "m": 20, "i": "Grow in the direction clients already ask about. If website clients keep requesting online shops, learn that next; if Python clients want reports, learn data tools. One new skill at a time, added to your packages only after you have built a sample with it.", "p": ["Let client requests guide learning", "One new skill at a time, with a sample", "Add to packages only when you can deliver"], "c": "Next-skill decision\n-------------------\nClients keep asking for:  ____________\nSkill I need:             ____________\nSample I will build:      ____________\nNew package/price after:  ____________\nDeadline:                 ____________", "task": "Fill in this decision sheet using requests you imagine — or real ones you have already heard.", "q": "What should guide your next skill?", "o": ["Whatever is trending online", "What your clients repeatedly ask for", "The hardest skill available"], "a": 1, "why": "Client demand turns learning into income fastest."}, {"s": 4, "t": "Your 90-day growth plan", "m": 25, "i": "Put it together: ninety days, three monthly goals, weekly actions you can actually repeat. Month one builds proof, month two finds clients, month three delivers and improves. Review every Sunday, adjust honestly, and remember — steady freelancers win.", "p": ["Three monthly goals, weekly actions", "Proof first, then clients, then delivery", "Sunday review: keep, fix, drop"], "c": "90-day plan (example)\n---------------------\nMonth 1: 2 samples finished, profile live\nMonth 2: 20 proposals, first client project\nMonth 3: deliver, review, raise price a little\nWeekly:  learn 3h, build 3h, proposals 2h\nSunday:  15-minute review and plan", "task": "Write your real 90-day plan with dates. Make week one so small you cannot fail it — then start today.", "q": "What makes a 90-day plan work?", "o": ["Huge goals with no weekly actions", "Monthly goals broken into repeatable weekly actions", "Keeping it secret"], "a": 1, "why": "Small weekly actions are how ninety days change everything."}];

  /* ---------- Subjects: switching, state, text ---------- */
  var SUBJECTS={
    web:{name:"Web Development",stages:WEB_STAGES,lessons:WEB_LESSONS,studyMinutes:3600,
      filterLabels:["1 · HTML","2 · CSS","3 · Responsive","4 · JavaScript","5 · Interactive","6 · Ship it"],
      eyebrow:"Web Development · All 35 lessons live",
      title:'Learn web development <span class="hl">like royalty</span> — one clear <span class="blue">step</span> at a time.',
      sub:"No scattered videos. No guessing what comes next. DevRoyal gives you a structured royal path, a short lesson for today, hands-on practice, and a real project at every stage — all in simple English.",
      note:"<b>6 stages · 35 lessons · 6 projects.</b> Every lesson is written and ready below — read, copy the code, do the task, pass the quiz.",
      pathKicker:"The Web Development Path",pathTitle:"From your first tag to a live portfolio.",
      pathIntro:"Six stages, in the right order. Tap any stage to see its lessons, what you will be able to do afterwards, and the project you will build. Tap a lesson name to open it in the lesson library.",
      lessonsTitle:"All 35 lessons, written and ready.",
      lessonsIntro:"Every lesson follows the royal formula: a short explanation in simple English, key ideas, real code you can copy, a hands-on task, and a quick quiz. Work through them in order, or jump to any stage.",
      searchPlaceholder:"Search lessons… e.g. flexbox",
      searchHint:"No lessons match that search. Try a word like flexbox, loops or git.",
      dashCode:'<span class="c">&lt;!-- your first page --&gt;</span>\n<span class="t">&lt;h1&gt;</span>Hello, I am learning to code<span class="t">&lt;/h1&gt;</span>\n<span class="t">&lt;p&gt;</span>This page was built by me.<span class="t">&lt;/p&gt;</span>\n<span class="t">&lt;a</span> <span class="a">href</span>=<span class="s">"#projects"</span><span class="t">&gt;</span>See my work<span class="t">&lt;/a&gt;</span>'},
    python:{name:"Python",stages:PY_STAGES,lessons:PY_LESSONS,studyMinutes:2400,
      filterLabels:["1 · Foundations","2 · Decisions & Loops","3 · Data","4 · Functions & Files","5 · Real-World"],
      eyebrow:"Python · All 30 lessons live",
      title:'Learn Python <span class="hl">like royalty</span> — one clear <span class="blue">step</span> at a time.',
      sub:"No scattered videos. No guessing what comes next. DevRoyal gives you a structured royal path, a short lesson for today, hands-on practice, and a real project at every stage — all in simple English.",
      note:"<b>5 stages · 30 lessons · 5 projects.</b> Every lesson is written and ready below — read, copy the code, run it on your computer, do the task, pass the quiz.",
      pathKicker:"The Python Path",pathTitle:"From your first print to a real application.",
      pathIntro:"Five stages, in the right order. Tap any stage to see its lessons, what you will be able to do afterwards, and the project you will build. Tap a lesson name to open it in the lesson library.",
      lessonsTitle:"All 30 Python lessons, written and ready.",
      lessonsIntro:"Every lesson follows the royal formula: a short explanation in simple English, key ideas, real Python code you can copy and run, a hands-on task, and a quick quiz. Work through them in order, or jump to any stage.",
      searchPlaceholder:"Search lessons… e.g. loops",
      searchHint:"No lessons match that search. Try a word like loops, lists or functions.",
      dashCode:'<span class="c"># your first program</span>\n<span class="t">name</span> = <span class="s">"future developer"</span>\n<span class="t">print</span>(<span class="s">f"Hello, {name}"</span>)\n<span class="t">print</span>(<span class="s">"Learn · Build · Reign"</span>)'},
    java:{name:"Java",stages:JAVA_STAGES,lessons:JAVA_LESSONS,studyMinutes:2400,
      filterLabels:["1 · Foundations","2 · Decisions & Loops","3 · Arrays & Methods","4 · OOP","5 · Real-World"],
      eyebrow:"Java · All 30 lessons live",
      title:'Learn Java <span class="hl">like royalty</span> — one clear <span class="blue">step</span> at a time.',
      sub:"No scattered videos. No guessing what comes next. DevRoyal gives you a structured royal path, a short lesson for today, hands-on practice, and a real project at every stage — all in simple English.",
      note:"<b>5 stages · 30 lessons · 5 projects.</b> Every lesson is written and ready below — read, copy the code, compile and run it, do the task, pass the quiz.",
      pathKicker:"The Java Path",pathTitle:"From your first class to real applications.",
      pathIntro:"Five stages, in the right order. Tap any stage to see its lessons, what you will be able to do afterwards, and the project you will build. Tap a lesson name to open it in the lesson library.",
      lessonsTitle:"All 30 Java lessons, written and ready.",
      lessonsIntro:"Every lesson follows the royal formula: a short explanation in simple English, key ideas, real Java code you can copy and run, a hands-on task, and a quick quiz. Work through them in order, or jump to any stage.",
      searchPlaceholder:"Search lessons… e.g. loops",
      searchHint:"No lessons match that search. Try a word like loops, classes or arrays.",
      dashCode:'<span class="c">// your first program</span>\n<span class="t">public class</span> Main {\n  <span class="t">System.out</span>.println(<span class="s">"Hello, royal learner"</span>);\n}'},
    freelancing:{name:"Freelancing",stages:FREE_STAGES,lessons:FREE_LESSONS,studyMinutes:2100,
      filterLabels:["1 · Start Right","2 · Build Proof","3 · Find Clients","4 · Deliver","5 · Grow Safely"],
      eyebrow:"Freelancing · All 30 lessons live",
      title:'Learn freelancing <span class="hl">like royalty</span> — one clear <span class="blue">step</span> at a time.',
      sub:"Turn your skill into honest client work. DevRoyal gives you a structured royal path: start right, build proof, find clients, deliver like a professional, and grow safely — all in simple English, with no fake income promises.",
      note:"<b>5 stages · 30 lessons · 5 projects.</b> Every lesson is written and ready below — read it, copy the practical template, do the task, pass the quiz.",
      pathKicker:"The Freelancing Path",pathTitle:"From your first service to steady client work.",
      pathIntro:"Five stages, in the right order. Tap any stage to see its lessons, what you will be able to do afterwards, and the project you will build. Tap a lesson name to open it in the lesson library.",
      lessonsTitle:"All 30 Freelancing lessons, written and ready.",
      lessonsIntro:"Every lesson follows the royal formula: a short explanation in simple English, key ideas, a practical template you can copy, a hands-on task, and a quick quiz. Work through them in order, or jump to any stage.",
      searchPlaceholder:"Search lessons… e.g. proposal",
      searchHint:"No lessons match that search. Try a word like proposal, portfolio or pricing.",
      dashCode:'<span class="c"># your first service</span>\n<span class="t">Service</span>  = simple websites for small businesses\n<span class="t">Proof</span>    = 2 finished samples\n<span class="t">Next</span>     = send 5 honest proposals'}
  };
  var currentSubject='web', LESSONS=WEB_LESSONS;
  var subjectState={
    web:{completed:{},quiz:{},current:0,filter:'all',stage:0},
    python:{completed:{},quiz:{},current:0,filter:'all',stage:0},
    java:{completed:{},quiz:{},current:0,filter:'all',stage:0},
    freelancing:{completed:{},quiz:{},current:0,filter:'all',stage:0}
  };

  function applySubjectText(){
    var S=SUBJECTS[currentSubject];
    document.title='DevRoyal — Learn '+S.name+' Like Royalty';
    document.getElementById('heroEyebrow').innerHTML='<i></i> '+S.eyebrow;
    document.getElementById('heroTitle').innerHTML=S.title;
    document.getElementById('heroSub').textContent=S.sub;
    document.getElementById('heroNote').innerHTML=S.note;
    document.getElementById('pathKicker').textContent=S.pathKicker;
    document.getElementById('pathTitle').textContent=S.pathTitle;
    document.getElementById('pathIntro').textContent=S.pathIntro;
    document.getElementById('lessonsTitle').textContent=S.lessonsTitle;
    document.getElementById('lessonsIntro').textContent=S.lessonsIntro;
    document.getElementById('lessonSearch').placeholder=S.searchPlaceholder;
    document.getElementById('dashCode').innerHTML=S.dashCode;
    document.querySelectorAll('[data-subject]').forEach(function(b){
      b.setAttribute('aria-pressed', b.dataset.subject===currentSubject?'true':'false');
    });
  }

  function buildStageFilter(){
    var S=SUBJECTS[currentSubject], box=document.getElementById('stageFilter');
    var html='<button type="button" data-v="all" aria-pressed="'+(filterStage==='all')+'">All stages</button>';
    S.filterLabels.forEach(function(label,i){
      html+='<button type="button" data-v="'+i+'" aria-pressed="'+(filterStage===String(i))+'">'+label+'</button>';
    });
    box.innerHTML=html;
  }

  function switchSubject(key){
    if(!SUBJECTS[key]) return;
    var cur=subjectState[currentSubject];
    cur.completed=completed; cur.quiz=quizDone; cur.current=currentLesson; cur.filter=filterStage; cur.stage=selectedStage;
    currentSubject=key;
    var S=SUBJECTS[key], st=subjectState[key];
    stages=S.stages; LESSONS=S.lessons;
    completed=st.completed; quizDone=st.quiz||{}; currentLesson=st.current; filterStage=st.filter; selectedStage=st.stage;
    document.getElementById('lessonSearch').value='';
    applySubjectText();
    buildStageList();
    buildStageFilter();
    renderLessonList(); renderLesson(); renderProgress(); renderPlan(); saveProgress();
  }

  document.querySelectorAll('[data-subject]').forEach(function(b){
    b.addEventListener('click',function(){switchSubject(b.dataset.subject);});
  });
  document.querySelectorAll('[data-subject-link]').forEach(function(b){
    b.addEventListener('click',function(){
      switchSubject(b.dataset.subjectLink);
      document.getElementById('path').scrollIntoView({behavior:'smooth'});
    });
  });

  var lessonList=document.getElementById('lessonList'),
      lessonDetail=document.getElementById('lessonDetail'),
      lessonSearch=document.getElementById('lessonSearch');
  var currentLesson=0, filterStage='all', completed={}, quizDone={};

  function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function fmt(t){return esc(t).replace(/`([^`]+)`/g,'<code>$1</code>');}
  function completedCount(){return Object.keys(completed).filter(function(k){return completed[k];}).length;}

  function renderLessonList(){
    var q=lessonSearch.value.trim().toLowerCase(), html='';
    LESSONS.forEach(function(L,i){
      if(filterStage!=='all' && L.s!==+filterStage) return;
      if(q && (L.t+' '+stages[L.s].title).toLowerCase().indexOf(q)===-1) return;
      html+='<button type="button" class="lesson-item'+(completed[i]?' done':'')+'" data-lesson="'+i+'" aria-current="'+(i===currentLesson)+'">'+
        '<span class="lnum">'+(completed[i]?'✓':(i+1))+'</span>'+
        '<span><h4>'+esc(L.t)+'</h4><small>Stage '+(L.s+1)+' · '+esc(stages[L.s].title)+' · '+L.m+' min</small></span>'+
        (completed[i]?'<span class="lcheck">Done</span>':'')+'</button>';
    });
    lessonList.innerHTML=html||'<div class="lesson-empty">'+SUBJECTS[currentSubject].searchHint+'</div>';
  }

  function renderProgress(){
    var n=completedCount(), pct=Math.round(n/LESSONS.length*100);
    document.getElementById('progressText').textContent=n+' of '+LESSONS.length+' lessons complete';
    document.getElementById('progressBar').style.width=pct+'%';
    var next=LESSONS.findIndex(function(_,i){return !completed[i];});
    if(next===-1) next=LESSONS.length-1;
    document.getElementById('dashBar').style.width=pct+'%';
    document.getElementById('dashLabel').textContent=pct+'% · Lesson '+(next+1)+' of '+LESSONS.length;
    document.getElementById('dashStage').textContent="Today's step · Stage "+(LESSONS[next].s+1);
    document.getElementById('dashTitle').textContent=n===LESSONS.length?'Course complete — portfolio time':LESSONS[next].t;
    document.getElementById('dashTime').textContent=LESSONS[next].m+' min';
    document.getElementById('dashNow').textContent='Lesson '+(next+1)+' · '+LESSONS[next].t;
    document.getElementById('dashNext').textContent=next+1<LESSONS.length
      ? 'Lesson '+(next+2)+' · '+LESSONS[next+1].t
      : 'Final project · '+stages[stages.length-1].project;
    document.getElementById('dashPathName').textContent=SUBJECTS[currentSubject].name+' path';
    document.getElementById('dashCourse').textContent='✓ All '+LESSONS.length+' lessons ready';
    var unlocked=stages.filter(function(stg,si){return completed[stageOffset(si)+stg.lessons.length-1];}).length;
    var pt=document.getElementById('projectsText');
    if(pt) pt.textContent=unlocked+' of '+stages.length+' stage projects unlocked';
    var hint=document.getElementById('progressHint');
    if(hint) hint.textContent=currentUser
      ? 'Saved to your student account in this browser.'
      : 'Browsing as a guest: progress is not saved. Create a free account to save it.';
    renderCertificate();
  }

  function isStageEnd(i){return i===LESSONS.length-1||LESSONS[i+1].s!==LESSONS[i].s;}

  function renderLesson(){
    var L=LESSONS[currentLesson], st=stages[L.s];
    var points=L.p.map(function(p){return '<li><span>'+fmt(p)+'</span></li>';}).join('');
    var opts=L.o.map(function(o,oi){return '<button type="button" class="opt'+(quizDone[currentLesson]&&oi===L.a?' correct':'')+'" data-o="'+oi+'">'+esc(o)+'</button>';}).join('');
    var live=(currentSubject==='web'&&L.s<=2)?'<button type="button" class="copy-btn" id="tryLiveBtn">▶ Try it live</button>':'';
    var project=isStageEnd(currentLesson)
      ? '<h5>Stage project unlocked</h5><div class="project-line" style="border-top:0;padding-top:0;margin-top:0"><span class="pico">P'+(L.s+1)+'</span><div><small>Stage '+(L.s+1)+' project</small><h4>'+esc(st.project)+'</h4><p style="color:var(--muted);font-weight:500;font-size:.93rem">'+esc(st.projectNote)+'</p></div></div>'
      : '';
    var isFree=currentSubject==='freelancing';
    var exTitle=isFree?'Practical example':'Code example';
    var exLabel=isFree?'Template':currentSubject==='python'?'Python':currentSubject==='java'?'Java':L.s===0?'HTML':L.s<=2?'CSS':L.s<=4?'JavaScript':'Reference';
    var copyLabel=isFree?'Copy template':'Copy code';
    lessonDetail.innerHTML=
      '<span class="tag">Lesson '+(currentLesson+1)+' of '+LESSONS.length+' · Stage '+(L.s+1)+' · '+esc(st.title)+' · '+L.m+' min</span>'+
      '<h3>'+esc(L.t)+'</h3><p class="intro">'+fmt(L.i)+'</p>'+
      '<h5>Key ideas</h5><ul class="key-points">'+points+'</ul>'+
      '<h5>'+exTitle+'</h5><div class="code-block"><div class="cb-bar"><span>'+exLabel+'</span>'+
      '<span style="display:flex;gap:8px">'+live+'<button type="button" class="copy-btn" id="copyCodeBtn">'+copyLabel+'</button></span></div>'+
      '<pre>'+esc(L.c)+'</pre></div>'+
      '<h5>Your task</h5><div class="try-task"><b>Exercise</b>'+esc(L.task)+'</div>'+
      '<h5>Quick check</h5><div class="lesson-quiz"><h4>'+esc(L.q)+'</h4><div class="opts" id="lessonOpts">'+opts+'</div>'+
      '<p class="q-feedback'+(quizDone[currentLesson]?' show':'')+'" id="lessonFb">'+(quizDone[currentLesson]?'✓ Quiz completed — '+esc(L.why):'')+'</p></div>'+project+
      '<div class="lesson-nav">'+
      '<button type="button" class="btn" id="prevLesson" '+(currentLesson===0?'disabled':'')+'>← Previous</button>'+
      '<button type="button" class="btn '+(completed[currentLesson]?'btn-gold':'btn-primary')+'" id="completeLesson">'+(completed[currentLesson]?'✓ Completed':'Mark complete')+'</button>'+
      '<span class="spacer"></span>'+
      '<button type="button" class="btn" id="nextLesson" '+(currentLesson===LESSONS.length-1?'disabled':'')+'>Next lesson →</button></div>';

    document.getElementById('lessonOpts').addEventListener('click',function(e){
      var btn=e.target.closest('.opt'); if(!btn) return;
      var fb=document.getElementById('lessonFb');
      this.querySelectorAll('.opt').forEach(function(x){x.classList.remove('correct','wrong');});
      if(+btn.dataset.o===L.a){btn.classList.add('correct');fb.textContent='✓ '+L.why;quizDone[currentLesson]=true;}
      else{btn.classList.add('wrong');fb.textContent='✕ Not quite — re-read the key ideas and try again.';}
      fb.classList.add('show'); saveProgress();
    });
    document.getElementById('copyCodeBtn').addEventListener('click',function(){
      var btn=this;
      function done(){btn.textContent='Copied ✓';setTimeout(function(){btn.textContent=copyLabel;},1600);}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(L.c).then(done,done);}
      else{var ta=document.createElement('textarea');ta.value=L.c;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();done();}
    });
    var tryBtn=document.getElementById('tryLiveBtn');
    if(tryBtn) tryBtn.addEventListener('click',function(){
      if(L.s===0){editor.value=L.c;}
      else{
        editor.value='<style>\n'+L.c+'\n</style>\n'+
        '<nav class="nav"><strong>DevRoyal</strong><span>Home · Lessons · Projects</span></nav>\n'+
        '<div class="container"><h1 id="title">Practice heading</h1>\n'+
        '<p class="intro">Edit the CSS above and press Run to see it change.</p>\n'+
        '<div class="row cards gallery">\n'+
        '<div class="card box tile"><h3>Card one</h3><p class="price">Rs 500</p><a class="btn accent" href="#">Open</a></div>\n'+
        '<div class="card box tile"><h3>Card two</h3><p>Second card text.</p><a class="btn" href="#">Open</a></div>\n'+
        '<div class="card box tile"><h3>Card three</h3><p>Third card text.</p><a class="btn" href="#">Open</a></div>\n'+
        '</div></div>';
      }
      run();
      document.getElementById('lesson').scrollIntoView({behavior:'smooth'});
    });
    document.getElementById('prevLesson').addEventListener('click',function(){if(currentLesson>0)openLesson(currentLesson-1,false);});
    document.getElementById('nextLesson').addEventListener('click',function(){if(currentLesson<LESSONS.length-1)openLesson(currentLesson+1,false);});
    document.getElementById('completeLesson').addEventListener('click',function(){
      completed[currentLesson]=!completed[currentLesson];
      renderLessonList(); renderProgress(); renderLesson(); renderPlan(); saveProgress();
    });
  }

  function openLesson(i,scroll){
    currentLesson=i;
    renderLessonList(); renderLesson(); saveProgress();
    if(scroll) document.getElementById('lessons').scrollIntoView({behavior:'smooth'});
  }

  lessonList.addEventListener('click',function(e){
    var btn=e.target.closest('[data-lesson]'); if(!btn) return;
    openLesson(+btn.dataset.lesson,false);
    if(window.innerWidth<=920) lessonDetail.scrollIntoView({behavior:'smooth'});
  });
  document.getElementById('stageFilter').addEventListener('click',function(e){
    var btn=e.target.closest('button'); if(!btn) return;
    this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false');});
    btn.setAttribute('aria-pressed','true');
    filterStage=btn.dataset.v; renderLessonList(); saveProgress();
  });
  lessonSearch.addEventListener('input',renderLessonList);
  detail.addEventListener('click',function(e){
    var btn=e.target.closest('[data-open-lesson]'); if(!btn) return;
    filterStage='all';
    document.querySelectorAll('#stageFilter button').forEach(function(x){
      x.setAttribute('aria-pressed',x.dataset.v==='all'?'true':'false');});
    lessonSearch.value='';
    openLesson(+btn.dataset.openLesson,true);
  });
  renderLessonList(); renderLesson(); renderProgress();

  /* ---------- Study plan builder ---------- */
  var plan={time:60,days:5,goal:'job'};
  var goalText={
    job:{label:'first job',focus:'portfolio projects and interview-ready skills',extra:'Review one interview question from this week\u2019s topics.'},
    freelance:{label:'freelancing',focus:'client-style projects you can show and sell',extra:'Practise describing this week\u2019s project like a client offer.'},
    personal:{label:'personal projects',focus:'building things you personally want to exist',extra:'Add one small feature of your own idea to this week\u2019s project.'}
  };
  var dayNames=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

  function seg(id,key,parse){
    var box=document.getElementById(id);
    box.addEventListener('click',function(e){
      var btn=e.target.closest('button'); if(!btn) return;
      box.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false');});
      btn.setAttribute('aria-pressed','true');
      plan[key]=parse?parse(btn.dataset.v):btn.dataset.v;
      renderPlan(); saveProgress();
    });
  }
  seg('timeSeg','time',Number); seg('daysSeg','days',Number); seg('goalSeg','goal',null);

  function renderPlan(){
    var totalMin=plan.time*plan.days;
    var total=totalMin>=60 ? (totalMin/60).toString().replace('.0','')+' hours' : totalMin+' minutes';
    var weeks=Math.max(4,Math.round(SUBJECTS[currentSubject].studyMinutes/totalMin));
    var g=goalText[plan.goal];
    document.getElementById('planTitle').innerHTML='Your week: <span>'+total+'</span>';
    var perWeek=Math.max(1,Math.round(LESSONS.length/weeks));
    var nextIdx=LESSONS.findIndex(function(_,i){return !completed[i];});
    if(nextIdx===-1) nextIdx=LESSONS.length-1;
    document.getElementById('planSummary').textContent=
      'At '+plan.time+' minutes a day, '+plan.days+' days a week, you finish all '+LESSONS.length+' '+SUBJECTS[currentSubject].name+' lessons in about '+weeks+
      ' weeks — roughly '+perWeek+' lesson'+(perWeek>1?'s':'')+' a week, with focus on '+g.focus+
      '. Your next lesson is Lesson '+(nextIdx+1)+': '+LESSONS[nextIdx].t+'.';
    var pattern=[
      ['Lesson '+(nextIdx+1)+': '+LESSONS[nextIdx].t,'Read it in the lesson library and do the exercise.'],
      ['Practice','Redo yesterday\u2019s exercise from memory, then the new one.'],
      ['New lesson','Take notes in your own words as you go.'],
      ['Practice + quiz','Finish the stage quiz and fix every mistake.'],
      ['Project time','Build this stage\u2019s project, piece by piece.'],
      ['Project + review',g.extra]
    ];
    var html='';
    for(var d=0;d<plan.days;d++){
      var p=pattern[Math.min(d,pattern.length-1)];
      if(d===plan.days-1 && plan.days>2) p=['Project + review',g.extra];
      html+='<li><span class="day">'+dayNames[d]+'</span><span class="what">'+p[0]+' · '+plan.time+' min<small>'+p[1]+'</small></span></li>';
    }
    document.getElementById('weekList').innerHTML=html;
  }
  renderPlan();

  /* ---------- Student accounts (saved in this browser) ---------- */
  var ACCOUNTS_KEY='devroyal_accounts_v1', SESSION_KEY='devroyal_session_v1', GUEST_KEY='devroyal_guest_v1';
  var currentUser=null, isGuest=false, currentUserName='', guestSnapshot=null;

  function loadAccounts(){
    try{return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)||'{}');}catch(e){return {};}
  }
  function storeAccounts(a){
    try{localStorage.setItem(ACCOUNTS_KEY,JSON.stringify(a));}catch(e){}
  }
  function randomSalt(){
    var out='';
    if(window.crypto&&crypto.getRandomValues){
      var buf=new Uint8Array(16); crypto.getRandomValues(buf);
      buf.forEach(function(b){out+=('0'+b.toString(16)).slice(-2);});
    }else{
      for(var i=0;i<32;i++) out+='0123456789abcdef'[Math.floor(Math.random()*16)];
    }
    return out;
  }
  function fallbackHash(text){
    var h1=0xdeadbeef,h2=0x41c6ce57;
    for(var r=0;r<1000;r++){
      for(var i=0;i<text.length;i++){
        var ch=text.charCodeAt(i);
        h1=Math.imul(h1^ch,2654435761); h2=Math.imul(h2^ch,1597334677);
      }
      h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
      h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
    }
    return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0');
  }
  function hashPassword(password,salt,scheme){
    var text=salt+'::'+password;
    if(scheme!=='fallback'&&window.crypto&&crypto.subtle&&crypto.subtle.digest){
      return crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)).then(function(buf){
        var hex=''; new Uint8Array(buf).forEach(function(b){hex+=('0'+b.toString(16)).slice(-2);});
        return {hash:hex,scheme:'sha256'};
      }).catch(function(){return {hash:fallbackHash(text),scheme:'fallback'};});
    }
    return Promise.resolve({hash:fallbackHash(text),scheme:'fallback'});
  }

  function freshSubjectState(){
    return {web:{completed:{},quiz:{},current:0,filter:'all',stage:0},
            python:{completed:{},quiz:{},current:0,filter:'all',stage:0},
            java:{completed:{},quiz:{},current:0,filter:'all',stage:0},
            freelancing:{completed:{},quiz:{},current:0,filter:'all',stage:0}};
  }
  function syncCurrentState(){
    var cur=subjectState[currentSubject];
    cur.completed=completed; cur.quiz=quizDone; cur.current=currentLesson;
    cur.filter=filterStage; cur.stage=selectedStage;
  }
  function saveProgress(){
    if(!currentUser) return;
    syncCurrentState();
    var accounts=loadAccounts(), acc=accounts[currentUser];
    if(!acc) return;
    var certificates=(acc.progress&&acc.progress.certificates)||{};
    Object.keys(SUBJECTS).forEach(function(k){
      var done=Object.keys(subjectState[k].completed).filter(function(i){return subjectState[k].completed[i];}).length;
      if(done>=SUBJECTS[k].lessons.length && !certificates[k]) certificates[k]=new Date().toISOString();
    });
    acc.progress={subject:currentSubject,plan:plan,subjects:subjectState,sampleQuiz:answered,certificates:certificates};
    accounts[currentUser]=acc; storeAccounts(accounts);
    renderCertificate();
  }
  function syncPlanSegs(){
    [['timeSeg',plan.time],['daysSeg',plan.days],['goalSeg',plan.goal]].forEach(function(pair){
      document.querySelectorAll('#'+pair[0]+' button').forEach(function(b){
        b.setAttribute('aria-pressed',String(b.dataset.v)===String(pair[1])?'true':'false');
      });
    });
  }
  function restoreSampleQuiz(){
    quiz.forEach(function(item,qi){
      var fb=document.getElementById('fb'+qi);
      quizBox.querySelectorAll('[data-q="'+qi+'"]').forEach(function(b){b.classList.remove('correct','wrong');});
      if(answered[qi]){
        var btn=quizBox.querySelector('[data-q="'+qi+'"][data-o="'+item.answer+'"]');
        if(btn) btn.classList.add('correct');
        if(fb){fb.textContent='✓ '+item.why;fb.classList.add('show');}
      }else if(fb){fb.textContent='';fb.classList.remove('show');}
    });
    var done=Object.keys(answered).filter(function(k){return answered[k];}).length;
    quizScore.textContent=done===quiz.length
      ? '🎉 3 / 3 — Stage 1, Lesson 1 complete. Next step: links and images.'
      : (done>0?'Score: '+done+' / '+quiz.length:'');
  }
  function applyProgress(progress){
    subjectState=freshSubjectState();
    plan={time:60,days:5,goal:'job'};
    answered={};
    var subject='web';
    if(progress){
      ['web','python','java','freelancing'].forEach(function(k){
        var src=progress.subjects&&progress.subjects[k];
        if(src) subjectState[k]={completed:src.completed||{},quiz:src.quiz||{},
          current:src.current||0,filter:src.filter||'all',stage:src.stage||0};
      });
      if(progress.plan) plan={time:progress.plan.time||60,days:progress.plan.days||5,goal:progress.plan.goal||'job'};
      if(progress.sampleQuiz) answered=progress.sampleQuiz;
      if(SUBJECTS[progress.subject]) subject=progress.subject;
    }
    /* set globals to web state first so switchSubject copies identity, then switch */
    completed=subjectState.web.completed; quizDone=subjectState.web.quiz;
    currentLesson=subjectState.web.current; filterStage=subjectState.web.filter;
    selectedStage=subjectState.web.stage; currentSubject='web';
    document.getElementById('lessonSearch').value='';
    syncPlanSegs(); restoreSampleQuiz();
    switchSubject(subject);
  }
  function showStudent(acc){
    currentUserName=acc.name;
    document.getElementById('studentName').textContent=acc.name;
    document.getElementById('logoutBtn').textContent='Log out';
    document.getElementById('studentAvatar').textContent=(acc.name.trim()[0]||'S').toUpperCase();
    var first=acc.name.trim().split(/\s+/)[0];
    document.getElementById('greeting').textContent='Welcome back, '+first+' — your royal path continues.';
  }
  function enterApp(email,acc){
    currentUser=email; isGuest=false; guestSnapshot=null;
    try{localStorage.setItem(SESSION_KEY,email);localStorage.removeItem(GUEST_KEY);}catch(e){}
    document.documentElement.classList.remove('guest');
    applyProgress(acc.progress);
    showStudent(acc);
    document.documentElement.classList.remove('locked');
    saveProgress();
    renderCertificate();
    window.scrollTo(0,0);
  }
  function enterGuest(){
    currentUser=null; currentUserName=''; isGuest=true;
    try{localStorage.setItem(GUEST_KEY,'1');}catch(e){}
    applyProgress(null);
    document.getElementById('studentName').textContent='Guest';
    document.getElementById('studentAvatar').textContent='G';
    document.getElementById('logoutBtn').textContent='Sign in';
    document.getElementById('greeting').textContent='Welcome, guest! Every course is open — create a free account to save your progress.';
    document.documentElement.classList.add('guest');
    document.documentElement.classList.remove('locked');
    renderCertificate();
    window.scrollTo(0,0);
  }
  function goAuth(tab){
    if(isGuest){
      syncCurrentState();
      guestSnapshot={subject:currentSubject,plan:plan,
        subjects:JSON.parse(JSON.stringify(subjectState)),sampleQuiz:answered};
    }
    isGuest=false;
    try{localStorage.removeItem(GUEST_KEY);}catch(e){}
    document.documentElement.classList.remove('guest');
    setAuthTab(tab||'signup');
    document.documentElement.classList.add('locked');
    window.scrollTo(0,0);
  }
  function leaveApp(){
    if(isGuest){ goAuth('login'); return; }
    saveProgress();
    currentUser=null; currentUserName=''; isGuest=false;
    try{localStorage.removeItem(SESSION_KEY);localStorage.removeItem(GUEST_KEY);}catch(e){}
    document.documentElement.classList.remove('guest');
    applyProgress(null);
    document.getElementById('greeting').textContent='';
    document.getElementById('liPassword').value='';
    document.getElementById('suPassword').value='';
    document.getElementById('suConfirm').value='';
    setAuthTab('login');
    document.documentElement.classList.add('locked');
    window.scrollTo(0,0);
  }
  document.getElementById('logoutBtn').addEventListener('click',leaveApp);
  document.getElementById('guestBtn').addEventListener('click',enterGuest);
  document.getElementById('guestSignupBtn').addEventListener('click',function(){goAuth('signup');});

  /* auth tabs */
  var signupForm=document.getElementById('signupForm'), loginForm=document.getElementById('loginForm');
  function setAuthTab(which){
    var signup=which==='signup';
    document.getElementById('tabSignup').setAttribute('aria-selected',signup?'true':'false');
    document.getElementById('tabLogin').setAttribute('aria-selected',signup?'false':'true');
    signupForm.hidden=!signup; loginForm.hidden=signup;
    document.getElementById('authTitle').textContent=signup?'Create your student account':'Welcome back, royal learner';
    document.getElementById('authSub').textContent=signup
      ? 'Free forever for learners. One minute, and Lesson 1 is yours.'
      : 'Log in to continue exactly where you left off — your progress is waiting.';
  }
  document.getElementById('tabSignup').addEventListener('click',function(){setAuthTab('signup');});
  document.getElementById('tabLogin').addEventListener('click',function(){setAuthTab('login');});
  document.querySelectorAll('[data-auth-tab]').forEach(function(b){
    b.addEventListener('click',function(){setAuthTab(b.dataset.authTab);});
  });
  document.querySelectorAll('.pw-toggle').forEach(function(b){
    b.addEventListener('click',function(){
      var input=document.getElementById(b.dataset.pw);
      var show=input.type==='password';
      input.type=show?'text':'password';
      b.textContent=show?'Hide':'Show';
    });
  });
  function authError(id,msg){
    var box=document.getElementById(id);
    box.textContent=msg; box.classList.toggle('show',!!msg);
  }
  function markInvalid(id,bad){document.getElementById(id).setAttribute('aria-invalid',bad?'true':'false');}
  function validEmail(email){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);}

  signupForm.addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('suName').value.trim();
    var email=document.getElementById('suEmail').value.trim().toLowerCase();
    var password=document.getElementById('suPassword').value;
    var confirm=document.getElementById('suConfirm').value;
    ['suName','suEmail','suPassword','suConfirm'].forEach(function(id){markInvalid(id,false);});
    function fail(id,msg){markInvalid(id,true);authError('signupError',msg);document.getElementById(id).focus();}
    if(name.length<2) return fail('suName','Please enter your full name (at least 2 characters).');
    if(!validEmail(email)) return fail('suEmail','Please enter a valid email address, like you@example.com.');
    if(password.length<8) return fail('suPassword','Your password is too short — use at least 8 characters.');
    if(password!==confirm) return fail('suConfirm','The two passwords do not match. Please type them again.');
    var accounts=loadAccounts();
    if(accounts[email]) return fail('suEmail','An account with this email already exists. Please log in instead.');
    authError('signupError','');
    var btn=document.getElementById('signupBtn');
    btn.disabled=true; btn.textContent='Creating your account…';
    var salt=randomSalt();
    hashPassword(password,salt).then(function(result){
      var acc={name:name,email:email,salt:salt,hash:result.hash,scheme:result.scheme,
               createdAt:new Date().toISOString(),progress:guestSnapshot};
      guestSnapshot=null;
      accounts=loadAccounts(); accounts[email]=acc; storeAccounts(accounts);
      btn.disabled=false; btn.textContent='Create account & start learning →';
      enterApp(email,acc);
    });
  });

  loginForm.addEventListener('submit',function(e){
    e.preventDefault();
    var email=document.getElementById('liEmail').value.trim().toLowerCase();
    var password=document.getElementById('liPassword').value;
    ['liEmail','liPassword'].forEach(function(id){markInvalid(id,false);});
    function fail(id,msg){markInvalid(id,true);authError('loginError',msg);document.getElementById(id).focus();}
    if(!validEmail(email)) return fail('liEmail','Please enter a valid email address, like you@example.com.');
    if(!password) return fail('liPassword','Please enter your password.');
    var accounts=loadAccounts(), acc=accounts[email];
    if(!acc) return fail('liEmail','No account found with this email. Please sign up first, or check the spelling.');
    authError('loginError','');
    var btn=document.getElementById('loginBtn');
    btn.disabled=true; btn.textContent='Logging you in…';
    hashPassword(password,acc.salt,acc.scheme).then(function(result){
      btn.disabled=false; btn.textContent='Log in & continue learning →';
      if(result.hash!==acc.hash) return fail('liPassword','Incorrect password. Please try again — passwords are case-sensitive.');
      enterApp(email,acc);
    });
  });


  /* ---------- Certificate ---------- */
  function subjectDoneCount(state,key){
    if(!state||!state.completed) return 0;
    return Object.keys(state.completed).filter(function(i){return state.completed[i];}).length;
  }
  function fmtDate(iso){
    var d=iso?new Date(iso):new Date();
    if(isNaN(d)) d=new Date();
    return d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  }
  function renderCertificate(){
    var body=document.getElementById('certBody');
    if(!body) return;
    syncCurrentState();
    var keys=Object.keys(SUBJECTS);
    var finished=keys.filter(function(k){return subjectDoneCount(subjectState[k],k)>=SUBJECTS[k].lessons.length;});
    if(currentUser && finished.length){
      var accounts=loadAccounts();
      var certs=(accounts[currentUser]&&accounts[currentUser].progress&&accounts[currentUser].progress.certificates)||{};
      body.innerHTML='<div class="cert-grid">'+finished.map(function(k){
        return '<article class="cert-card">'+
          '<div class="cert-brand">Dev<span>Royal</span>.</div>'+
          '<h3>Certificate of Completion</h3>'+
          '<p>This certificate is proudly presented to</p>'+
          '<div class="cert-name">'+esc(currentUserName||'DevRoyal Student')+'</div>'+
          '<p>for successfully completing the full course</p>'+
          '<p class="cert-course">'+esc(SUBJECTS[k].name)+' — '+SUBJECTS[k].lessons.length+' lessons</p>'+
          '<p class="cert-date">Completed on '+fmtDate(certs[k])+' · Learn · Build · Reign</p>'+
          '</article>';
      }).join('')+'</div>';
      return;
    }
    var rows=keys.map(function(k){
      var n=subjectDoneCount(subjectState[k],k), total=SUBJECTS[k].lessons.length;
      return '<li>'+esc(SUBJECTS[k].name)+'<span>'+n+' of '+total+' lessons'+(n>=total?' · complete':'')+'</span></li>';
    }).join('');
    var msg=currentUser
      ? 'Complete every lesson in any course and your named certificate will appear here automatically.'
      : 'Certificates are issued to logged-in students. You are browsing as a guest, so progress is not saved — create a free account, finish a course, and your certificate will appear here with your name.';
    body.innerHTML='<div class="cert-empty"><h3>Your certificate is waiting at the finish line.</h3><p>'+msg+'</p><ul class="cert-progress">'+rows+'</ul></div>';
  }
  /* restore session on load */
  (function restoreSession(){
    var email=null;
    try{email=localStorage.getItem(SESSION_KEY);}catch(e){}
    var accounts=loadAccounts();
    if(email&&accounts[email]){
      currentUser=email; isGuest=false;
      applyProgress(accounts[email].progress);
      showStudent(accounts[email]);
      document.documentElement.classList.remove('locked');
      renderCertificate();
    }else if(localStorage.getItem(GUEST_KEY)==='1'){
      enterGuest();
    }else{
      document.documentElement.classList.add('locked');
      /* returning students land on log in, brand-new visitors on sign up */
      setAuthTab(Object.keys(accounts).length?'login':'signup');
      renderCertificate();
    }
  })();
})();
