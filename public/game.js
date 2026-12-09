'use strict';
const questions = [["3·1운동","3·1운동이 시작된 해는?","1919년","1905년|1910년|1932년","대한민국 임시정부가 수립된 해와 같아요.","1919년 3월 1일을 기점으로 독립을 요구하는 만세운동이 전국으로 퍼졌어요.",0],["3·1운동","3·1절은 몇 월 며칠일까요?","3월 1일","4월 11일|8월 15일|11월 3일","운동의 이름에 날짜가 들어 있어요.","3월 1일은 1919년 시작된 3·1운동의 뜻을 기리는 국경일이에요.",0],["3·1운동","3·1운동에 참여한 사람들이 외친 구호는?","대한독립 만세","광복군 창설|임시헌장 공포|흥사단 창립","함께 소리 높여 외치는 말이에요.","사람들은 독립선언서를 알리고 대한독립 만세를 외치며 독립 의지를 드러냈어요.",0],["3·1운동","3·1운동이 수립에 영향을 준 조직은?","대한민국 임시정부","조선총독부|대한제국|통감부","1919년 상하이에서 출범했어요.","3·1운동으로 드러난 독립 의지는 대한민국 임시정부 수립으로 이어졌어요.",0],["유관순","천안 아우내 만세운동에 참여한 인물은?","유관순","윤봉길|김구|안창호","이화학당에서 공부한 학생이에요.","유관순은 고향 천안에서 주민들과 함께 아우내 만세운동을 준비했어요.",1],["유관순","유관순이 고향에서 만세운동에 참여한 장소는?","아우내 장터","하얼빈역|홍커우공원|충칭","충청남도 천안의 장터예요.","1919년 4월 1일 천안 아우내 장날에 주민들이 모여 독립 만세를 외쳤어요.",1],["유관순","유관순이 다닌 학교는?","이화학당","신흥무관학교|흥사단|태학","서울의 여성 교육기관이에요.","유관순은 이화학당에 다니던 중 3·1운동을 접하고 고향에서도 만세운동에 참여했어요.",1],["유관순","아우내 만세운동이 열린 날은?","1919년 4월 1일","1909년 10월 26일|1932년 4월 29일|1940년 9월 17일","서울의 3·1운동이 시작된 지 한 달 뒤예요.","1919년 4월 1일 아우내 장날에 유관순과 주민들이 함께 만세운동에 참여했어요.",1],["임시정부","대한민국 임시정부가 처음 수립된 도시는?","상하이","충칭|베이징|도쿄","윤봉길 의거가 일어난 도시이기도 해요.","대한민국 임시정부는 1919년 4월 중국 상하이에서 수립되었어요.",2],["임시정부","상하이에서 제정한 대한민국 임시헌장이 정한 국호는?","대한민국","대한제국|고려|조선","오늘날에도 쓰는 나라 이름이에요.","1919년 대한민국 임시헌장은 국호를 대한민국으로 정했어요.",2],["임시정부","1940년 대한민국 임시정부가 정착한 중국 도시는?","충칭","상하이|도쿄|하얼빈","이곳에서 한국광복군이 창설되었어요.","임시정부는 여러 도시를 거쳐 1940년 충칭에 정착했어요.",2],["임시정부","1944년 대한민국 임시정부가 동맹국에 요구한 것은?","임시정부 승인","조선총독부 설치|일제 통치 연장|대한제국 선포","독립을 대표하는 정부로 인정받으려 했어요.","임시정부는 외교 활동을 통해 동맹국에 정부 승인을 요구했어요.",2],["한국광복군","대한민국 임시정부가 충칭에서 창설한 군대는?","한국광복군","친위대|별기군|훈련도감","나라의 독립을 되찾는다는 뜻의 ‘광복’이 들어가요.","1940년 충칭에서 창설된 한국광복군은 대한민국 임시정부의 국군이었어요.",3],["한국광복군","한국광복군이 창설된 해는?","1940년","1909년|1919년|1932년","임시정부가 충칭에 정착한 해예요.","한국광복군은 1940년 9월 17일 중국 충칭에서 창설되었어요.",3],["한국광복군","한국광복군을 창설한 주체는?","대한민국 임시정부","조선총독부|통감부|대한제국","1919년 상하이에서 출범한 정부예요.","대한민국 임시정부는 독립전쟁을 수행하고자 한국광복군을 창설했어요.",3],["안중근","하얼빈 의거로 기억되는 독립운동가는?","안중근","안창호|유관순|윤봉길","성은 안씨이고 이름의 첫 글자가 ‘중’이에요.","1909년 안중근은 중국 하얼빈에서 의거를 일으켰어요.",4],["안중근","안중근 의거가 일어난 도시는?","하얼빈","상하이|충칭|천안","중국 동북부에 있는 도시예요.","안중근 의거는 1909년 중국 하얼빈의 기차역에서 일어났어요.",4],["윤봉길","1932년 상하이 홍커우공원 의거의 인물은?","윤봉길","유관순|안창호|안중근","호는 ‘매헌’이에요.","윤봉길의 상하이 의거는 한국의 독립 의지를 해외에 알렸어요.",5],["윤봉길","윤봉길이 1932년 의거를 일으킨 장소는?","홍커우공원","아우내 장터|하얼빈역|탑골공원","상하이에 있는 공원이에요.","윤봉길의 의거는 1932년 4월 29일 상하이 홍커우공원에서 일어났어요.",5],["윤봉길","윤봉길의 호는?","매헌","백범|도산|만해","윤봉길 의사 기념관 이름에도 쓰여요.","‘매헌’은 윤봉길의 호예요. 매헌윤봉길의사기념관에서 그의 삶과 활동을 살펴볼 수 있어요.",5],["안창호","흥사단을 창립한 독립운동가는?","안창호","김구|유관순|윤봉길","호는 ‘도산’이에요.","안창호는 1913년 민족을 이끌 인재를 기르기 위해 흥사단을 세웠어요.",6],["안창호","안창호가 세운 인재 양성 단체는?","흥사단","한인애국단|한국광복군|조선총독부","이름이 ‘흥’으로 시작해요.","흥사단은 1913년에 출범한 인재 양성 단체예요.",6],["김구","‘백범’이라는 호를 쓴 독립운동가는?","김구","안창호|윤봉길|유관순","외자 이름이며 성은 김씨예요.","백범 김구는 대한민국 임시정부에서 활동하며 독립운동을 이끌었어요.",4],["김구","김구가 이끈 한인애국단에 참여한 인물은?","윤봉길","유관순|안중근|안창호","1932년 상하이 의거의 주인공이에요.","윤봉길은 김구가 이끈 한인애국단에 참여해 상하이 의거를 일으켰어요.",5]];
const sources = [
  'https://theme.archives.go.kr/next/koreaOfRecord/3_1.do',
  'https://edu.mpva.go.kr/hero/indeDetail.do?heroNo=100',
  'https://www.nmkpg.go.kr/webzine/story/cn.do?rid=323',
  'https://www.nmkpg.go.kr/webzine/story/cn.do?rid=368',
  'https://dhuman.mpva.go.kr/',
  'https://mpva.go.kr/mpva/selectBbsNttView.do?bbsNo=16&key=77&nttNo=5608',
  'https://mpva.go.kr/mpva/selectBbsNttView.do?bbsNo=16&key=77&nttNo=5481'
];
const $ = id => document.getElementById(id);
const canvas = $('field'), ctx = canvas.getContext('2d');
const fruitNames = ["대추","매실","감","사과","배","수박"];
const radii = [14,19,26,34,43,54];
const colors = ["#983e32","#81a94b","#e68035","#cd4944","#d1a450","#528956"];
const w = canvas.width, h = canvas.height;
let mode = 'home', player = '', cls = '', num = '', deadline = 0, score = 0, solved = 0, deck = [], index = 0;
const GAS_URL = 'https://script.google.com/macros/s/AKfycbz_IO4N5AVtXJZmw_ybG5-FWuXPAKZz7XIQLwkUtjC8R52weBWLhyyLMNu0iu_no3iRKQ/exec';
function submitGas(sheet) {
  try {
    fetch(GAS_URL, {method:'POST', mode:'no-cors', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({worksheetTitle:sheet, grade:'3', class:cls, number:num, name:player, noReflection:true})
    });
  } catch {}
}
let x = w / 2, fruit = 0, earned = false, bodies = [], attempted = 0, phase = '';
let frame = 0, lastTime = 0, carry = 0, crowded = 0, runId;
let nextFruit = 0, effects = [], dragging = null;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const randomFruit = () => Math.floor(Math.random() * 3);


let examMode = false;
let examFirst = 0;
let examMissed = [];
const examStorageKey = 'history-exam-checkpoint-v1';
function readCheckpoint() {
  try {
    const saved = JSON.parse(localStorage.getItem(examStorageKey));
    if (saved && typeof saved.player === 'string' && Number.isInteger(saved.index)
        && saved.index > 0 && saved.index < examQuestions.length
        && Number.isInteger(saved.solved) && Number.isInteger(saved.score)
        && Number.isInteger(saved.examFirst) && Array.isArray(saved.examMissed)
        && saved.examMissed.every(i=>Number.isInteger(i) && i>=0 && i<saved.index)) return saved;
  } catch {}
  return null;
}
function rememberExam() {
  const complete = index >= examQuestions.length;
  try {
    if (complete) localStorage.removeItem(examStorageKey);
    else if (index > 0) localStorage.setItem(examStorageKey,JSON.stringify({
      player,index,score,solved,examFirst,examMissed,nextFruit,bodies
    }));
  } catch {}
}
function updateResumeButton() {
  const saved = readCheckpoint();
  const button = $('resumeExam');
  button.hidden = !saved;
  if (saved) button.textContent = '이어서 풀기 · ' + saved.index + '/100 완료';
}
function showExamResults() {
  submitGas('전환기_한능검100제');
  ++rankRequest;
  screen('results');
  $('resultTag').textContent = '한능검 심화 · 시간 제한 없음';
  $('resultTitle').textContent = '100문제 완료!';
  $('resultText').textContent = player+' · 첫 답 정답 '+examFirst+'/100 · 최종 정답 '+solved+'/100 · 게임 '+score.toLocaleString('ko-KR')+'점';
  $('replay').hidden = false;
  $('rank').replaceChildren();
  const review = $('examReview');
  review.replaceChildren();
  review.hidden = false;
  const heading=document.createElement('h3');
  heading.textContent='첫 답에서 틀린 문제 '+examMissed.length+'개';
  review.append(heading);
  if(!examMissed.length) {
    const message=document.createElement('p');
    message.textContent='모든 문제를 첫 답에서 맞혔어요.';
    review.append(message);
  }
  for(const i of examMissed){
    const [,question,answer,,,explanation,source]=examQuestions[i];
    const item=document.createElement('details'), label=document.createElement('summary');
    label.textContent=(i+1)+'번 · '+question;
    const note=document.createElement('p');
    note.textContent=answer+' — '+explanation;
    const more=document.createElement('a');
    more.href=source;
    more.target='_blank';
    more.rel='noopener';
    more.textContent='관련 자료';
    item.append(label,note,more);
    review.append(item);
  }
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function screen(name) {
  mode = name;
  for (const id of ['home','play','results']) $(id).hidden = id !== name;
}
function active() {
  if (mode !== 'play') return false;
  if (!examMode && Date.now() >= deadline) {
    finish();
    return false;
  }
  return true;
}
function showFruit(id, kind) {
  const label = $(id);
  if (kind === undefined) label.textContent = '—';
  else label.replaceChildren(icon(kind),document.createTextNode(fruitNames[kind]));
  if (kind === undefined) label.removeAttribute('aria-label');
  else label.setAttribute('aria-label',fruitNames[kind]);
}
function updateScore(points) {
  score += points;
  $('score').textContent = score.toLocaleString('ko-KR');
}
function start(training=false,saved=null) {
  examMode=training;
  if (soundButton) startMusic();
  deadline = Date.now() + 180000;
  runId = globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random();
  bodies = [];
  effects = [];
  dragging = null;
  nextFruit = randomFruit();
  showFruit('nextFruit',nextFruit);
  score = solved = index = crowded = carry = lastTime = 0;
  x = w / 2;
  examFirst=0;
  examMissed=[];
  deck = examMode ? examQuestions : shuffle(questions);
  if (saved) {
    player=saved.player;
    index=saved.index;
    score=saved.score;
    solved=saved.solved;
    examFirst=saved.examFirst;
    examMissed=saved.examMissed;
    if (Number.isInteger(saved.nextFruit) && saved.nextFruit>=0 && saved.nextFruit<3) nextFruit=saved.nextFruit;
    if (Array.isArray(saved.bodies)) bodies=saved.bodies;
    showFruit('nextFruit',nextFruit);
  }
  $('play').dataset.exam=String(examMode);
  $('examExit').hidden=!examMode;
  $('progressLabel').textContent=examMode ? '문제 진행' : '남은 시간';
  $('clock').max=examMode ? deck.length : 180;
  $('clock').setAttribute('aria-label',examMode ? '완료한 문항 수' : '남은 시간');
  $('time').classList.remove('danger');
  screen('play');
  updateScore(0);
  nextQuestion();
  frame = requestAnimationFrame(loop);
}
function nextQuestion() {
  if (!active()) return;
  if (index >= deck.length && examMode) {
    cancelAnimationFrame(frame);
    showExamResults();
    return;
  }
  if (index >= deck.length) {
    const previous = deck.at(-1);
    deck = shuffle(questions);
    if (deck[0] === previous) deck.push(deck.shift());
    index = 0;
  }
  const [topic, question, answer, distractors] = deck[index];
  phase = 'question';
  attempted = 0;
  earned = false;
  $('drop').disabled = true;
  showFruit('fruit');
  $('feedback').hidden = $('next').hidden = true;
  $('category').textContent = topic;
  if (examMode) {
    $('time').textContent=(index+1)+'/'+deck.length;
    $('clock').value=index;
    $('next').textContent=index===deck.length-1 ? '결과 보기' : '다음 문제';
  } else $('next').textContent='다음 문제';
  $('prompt').textContent = question;
  $('choices').replaceChildren(...shuffle([answer,...distractors.split('|')]).map(value => {
    const button = document.createElement('button');
    button.textContent = value;
    button.addEventListener('click',() => choose(button,value));
    return button;
  }));
  $('prompt').focus({preventScroll:true});
}
function choose(button, value) {
  if (!active() || phase !== 'question' || button.disabled) return;
  const [, , answer, , hint, explanation, source] = deck[index];
  const correct = value === answer;
  button.classList.add(correct ? 'correct' : 'wrong');
  button.disabled = true;
  if (!correct && ++attempted === 1) {
    if (examMode) examMissed.push(index);
    feedback('아쉬워요. 한 번 더!', hint);
    $('choices').querySelector('button:not(:disabled)')?.focus({preventScroll:true});
    return;
  }
  for (const choice of $('choices').children) {
    choice.disabled = true;
    if (choice.textContent === answer) choice.classList.add('correct');
  }
  phase = correct ? 'drop' : 'next';
  feedback(correct ? '정답! 과일 1개를 놓으세요.' : '정답은 ' + answer + '예요.', explanation, source);
  if (correct) {
    if (examMode && attempted===0) examFirst++;
    solved++;
    updateScore(10);
    fruit = nextFruit;
    nextFruit = randomFruit();
    showFruit('nextFruit',nextFruit);
    earned = true;
    $('drop').disabled = false;
    showFruit('fruit',fruit);
    $('drop').focus({preventScroll:true});
  } else showNext();
}
function feedback(title, message, source) {
  const box = $('feedback');
  const label = document.createElement('strong'), copy = document.createElement('p');
  label.textContent = title;
  copy.textContent = message;
  box.replaceChildren(label, copy);
  if (source !== undefined) {
    const anchor = document.createElement('a');
    anchor.href = typeof source === 'string' ? source : sources[source];
    anchor.target = '_blank';
    anchor.rel = 'noopener';
    anchor.textContent = '사료·학습자료 보기';
    box.append(anchor);
  }
  box.hidden = false;
}
function showNext() {
  $('next').hidden = false;
  $('next').focus({preventScroll:true});
}
function drop() {
  if (!active() || !earned) return;
  const r = radii[fruit];
  bodies.push({x:clamp(x,r,w-r),y:r+5,vx:0,vy:1.8,kind:fruit,r,age:0});
  addEffect(clamp(x,r,w-r),r+5,colors[fruit]);
  earned = false;
  phase = 'next';
  $('drop').disabled = true;
  showFruit('fruit');
  showNext();
}
function clamp(n,min,max) { return Math.max(min,Math.min(n,max)); }

function simulate() {
  for (const effect of effects) effect.age++;
  effects = effects.filter(effect => effect.age < 38);
  for (const item of bodies) {
    item.age++;
    item.vy += .26;
    item.x += item.vx;
    item.y += item.vy;
    item.vx *= .99;
  }
  for (let pass=0; pass<4; pass++) {
    for (let i=0; i<bodies.length; i++) {
      const a = bodies[i];
      for (let j=i+1; j<bodies.length; j++) {
        const b = bodies[j];
        const dx = b.x-a.x, dy = b.y-a.y, distance = Math.hypot(dx,dy);
        const overlap = a.r+b.r-distance;
        if (overlap <= 0) continue;
        if (a.kind === b.kind) {
          const kind = a.kind + 1;
          const points = kind === fruitNames.length ? 100 : 10*(kind+1);
          addEffect((a.x+b.x)/2,(a.y+b.y)/2,colors[Math.min(kind,fruitNames.length-1)],points);
          bodies.splice(j,1);
          if (kind < fruitNames.length) {
            const r = radii[kind];
            bodies[i] = {x:clamp((a.x+b.x)/2,r,w-r),y:(a.y+b.y)/2,vx:(a.vx+b.vx)/2,vy:-1,kind,r,age:0};
          } else bodies.splice(i,1);
          updateScore(points);
          return;
        }
        const nx = distance ? dx/distance : 1, ny = distance ? dy/distance : 0;
        const massA = a.r*a.r, massB = b.r*b.r;
        const share = massB/(massA+massB);
        a.x -= nx*overlap*share; a.y -= ny*overlap*share;
        b.x += nx*overlap*(1-share); b.y += ny*overlap*(1-share);
        const speed = (b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
        if (speed < 0) {
          const impulse = -speed*1.08;
          a.vx -= nx*impulse*share; a.vy -= ny*impulse*share;
          b.vx += nx*impulse*(1-share); b.vy += ny*impulse*(1-share);
        }
      }
      if (a.x < a.r || a.x > w-a.r) {
        a.x = clamp(a.x,a.r,w-a.r);
        a.vx *= -.28;
      }
      if (a.y > h-a.r-3) {
        a.y = h-a.r-3;
        a.vy = Math.min(0,-a.vy*.12);
        a.vx *= .91;
      }
    }
  }
  crowded = bodies.some(item => item.age > 60 && item.y-item.r < 44 && Math.abs(item.vy)<.65) ? crowded+1 : 0;
  if (crowded > 85) {
    bodies = [];
    crowded = 0;
    if (!reduceMotion.matches) canvas.animate([{opacity:.35},{opacity:1}],{duration:380});
  }
}
function addEffect(xPos,yPos,color,points) {
  if (!reduceMotion.matches) effects.push({x:xPos,y:yPos,color,points,age:0});
}
function drawEffects() {
  ctx.save();
  for (const effect of effects) {
    const {age,x,y,color,points} = effect;
    const count = points ? 12 : 5;
    const spread = age*(points ? 1.5 : .7);
    ctx.globalAlpha = 1-age/38;
    ctx.fillStyle = color;
    for (let i=0;i<count;i++) {
      const angle = i*2*Math.PI/count;
      ctx.beginPath();
      ctx.arc(x+Math.cos(angle)*spread,y+Math.sin(angle)*spread,points ? 2.5 : 1.7,0,Math.PI*2);
      ctx.fill();
    }
    if (points) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(x,y,8+spread*.85,0,Math.PI*2);
      ctx.stroke();
      ctx.fillStyle = '#773823';
      ctx.font = 'bold 18px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('+'+points,x,clamp(y-12-age*.75,14,h-14));
    }
  }
  ctx.restore();
}

function icon(kind) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=48;
  canvas.setAttribute('aria-hidden','true');
  paintFruit(canvas.getContext('2d'),24,24,kind,20);
  return canvas;
}

function paintFruit(context,xPos,yPos,kind,r) {
  context.save();
  context.translate(xPos,yPos);
  context.scale(r,r);
  const tones=['#55251d','#415b2a','#a94720','#7b2925','#8c642c','#29553a'];
  const gradient=context.createRadialGradient(-.42,-.49,.03,.09,.13,1.24);
  gradient.addColorStop(0,'#fff3bb');
  gradient.addColorStop(.43,colors[kind]);
  gradient.addColorStop(1,tones[kind]);
  context.beginPath();
  if(kind===4) {
    context.moveTo(0,-.94);
    context.bezierCurveTo(.47,-.98,.37,-.33,.76,-.08);
    context.bezierCurveTo(1.29,.43,.71,.93,0,.94);
    context.bezierCurveTo(-.71,.93,-1.29,.43,-.76,-.08);
    context.bezierCurveTo(-.37,-.33,-.47,-.98,0,-.94);
  } else if(kind===3) {
    context.moveTo(0,-.58);
    context.bezierCurveTo(1.12,-1.2,1.2,.31,.55,.85);
    context.bezierCurveTo(.16,1.08,.13,.82,0,.84);
    context.bezierCurveTo(-.13,.82,-.16,1.08,-.55,.85);
    context.bezierCurveTo(-1.2,.31,-1.12,-1.2,0,-.58);
  } else {
    context.ellipse(0,.06,kind===0?.71:.93,kind===2?.76:.87,kind===0?.26:0,0,Math.PI*2);
  }
  context.closePath();
  context.fillStyle=gradient;
  context.fill();
  context.lineWidth=.055;
  context.strokeStyle=tones[kind];
  context.stroke();
  if(kind===5) {
    context.save();
    context.clip();
    context.lineWidth=.12;
    context.strokeStyle='#345d38';
    for(const offset of [-.54,-.18,.18,.54]) {
      context.beginPath();
      context.moveTo(offset*.68,-.84);
      context.bezierCurveTo(offset*1.5,-.29,offset*1.1,.35,offset*.72,.95);
      context.stroke();
    }
    context.restore();
  }
  context.strokeStyle='#643c27';
  context.lineWidth=.08;
  context.lineCap='round';
  context.beginPath();
  context.moveTo(0,kind===3?-.58:-.69);
  context.quadraticCurveTo(-.04,-.85,.05,-.97);
  context.stroke();
  context.fillStyle=kind===2?'#53613c':'#587747';
  context.beginPath();
  context.ellipse(.2,-.80,kind===2?.32:.25,.103,-.40,0,Math.PI*2);
  context.fill();
  if(kind===2) {
    context.beginPath();
    context.ellipse(-.2,-.75,.29,.1,.42,0,Math.PI*2);
    context.fill();
  }
  context.restore();
}
function drawFruit(xPos,yPos,kind,r) {
  paintFruit(ctx,xPos,yPos,kind,r);
}
function render() {
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='#a46b4c80';
  for (let row=72;row<h;row+=20) for (let col=10;col<w;col+=20) ctx.fillRect(col,row,1,1);
  ctx.beginPath(); ctx.setLineDash([5,5]); ctx.moveTo(0,44); ctx.lineTo(w,44);
  ctx.strokeStyle=crowded ? '#ab3d31' : '#a47755'; ctx.stroke(); ctx.setLineDash([]);
  if (earned) {
    const r=radii[fruit], aim=clamp(x,r,w-r);
    ctx.strokeStyle='#925b476d'; ctx.beginPath(); ctx.moveTo(aim,44); ctx.lineTo(aim,h); ctx.stroke();
    ctx.globalAlpha=.8;
    drawFruit(aim,r+5,fruit,r);
    ctx.globalAlpha=1;
  }
  for (const item of bodies) drawFruit(item.x,item.y,item.kind,item.r);
  drawEffects();
}
function loop(now) {
  if (!active()) return;
  if (!examMode) {
    const remaining = Math.max(0,Math.ceil((deadline-Date.now())/1000));
    $('time').textContent = Math.floor(remaining/60) + ':' + String(remaining%60).padStart(2,'0');
    $('clock').value = remaining;
    $('time').classList.toggle('danger',remaining <= 20);
  }
  carry += lastTime ? Math.min(50,now-lastTime) : 0;
  lastTime = now;
  while (carry >= 1000/60) { simulate(); carry -= 1000/60; }
  render();
  frame = requestAnimationFrame(loop);
}

function localRanks(record) {
  try {
    const records = JSON.parse(localStorage.getItem('seeds-ranks-v1') || '[]');
    if (record) {
      records.push(record);
      records.sort(compare);
      localStorage.setItem('seeds-ranks-v1',JSON.stringify(records.slice(0,100)));
    }
    return records;
  } catch { return record ? [record] : []; }
}
function compare(a,b) { return b.score-a.score || b.solved-a.solved || a.at-b.at; }
async function ranks(record, requestNumber) {
  const fallback = localRanks(record);
  try {
    const response = await fetch('/api/rank',record ? {
      method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify(record)
    } : {cache:'no-store'});
    if (!response.ok) throw Error('순위 요청 실패');
    const data = await response.json();
    if (mode === 'results' && requestNumber === rankRequest) displayRanks(data.rows,record,'전체 참가자 순위');
  } catch {
    if (mode === 'results' && requestNumber === rankRequest) displayRanks(fallback,record,'이 브라우저의 기록');
  }
}
let rankRequest = 0;
function displayRanks(rows, record, scope) {
  rows.sort(compare);
  const found = rows.findIndex(row => row.id === record?.id);
  const myRank = found < 0 ? 0 : found+1;
  $('resultTag').textContent = scope + (myRank ? ' · ' + myRank + '위' : '');
  const top = rows.slice(0,10);
  if (myRank > 10) top.push(rows[found]);
  $('rank').replaceChildren();
  for (const [i,row] of top.entries()) {
    const item = document.createElement('li');
    if (row.id === record?.id) item.className = 'mine';
    for (const text of [String(i===10 ? myRank : i+1)+'위',row.name,row.score.toLocaleString('ko-KR')+'점']) {
      const cell = document.createElement('span');
      cell.textContent = text;
      item.append(cell);
    }
    $('rank').append(item);
  }
  if (!rows.length) $('rank').textContent = '아직 등록된 기록이 없어요.';
}
function showResults(record) {
  $('examReview').hidden=true;
  screen('results');
  $('resultTag').textContent = '순위 불러오는 중';
  $('resultTitle').textContent = record ? '3분 도전 완료!' : '순위표';
  $('resultText').textContent = record ? player+' · '+score.toLocaleString('ko-KR')+'점 · 정답 '+solved+'개' : '점수가 같으면 정답 수와 기록 등록 순으로 표시해요.';
  $('rank').replaceChildren();
  $('replay').hidden = !record;
  ranks(record,++rankRequest);
}
function finish() {
  cancelAnimationFrame(frame);
  submitGas('전환기_기억의씨앗');
  showResults({id:runId,name:player,score,solved,at:Date.now()});
}

$('entry').addEventListener('submit',event => {
  event.preventDefault();
  player = $('nick').value.trim();
  cls = $('cls').value.trim();
  num = $('num').value.trim();
  if (!cls || !num) {
    alert('반과 번호를 입력해야 게임을 시작할 수 있어요.');
  } else if (player) {
    const training=event.submitter?.value!=='timed';
    const saved=training ? readCheckpoint() : null;
    if (saved && saved.player===player) start(true,saved);
    else start(training);
  }
  else {
    $('nick').setCustomValidity('닉네임을 입력하세요.');
    $('nick').reportValidity();
  }
});
$('nick').addEventListener('input',()=>$('nick').setCustomValidity($('nick').value.trim() ? '' : '닉네임을 입력하세요.'));
$('viewRanks').onclick=()=>showResults();
function goHome() {
  updateResumeButton();
  screen('home');
}
$('homeButton').onclick=goHome;
$('examExit').onclick=()=>{
  cancelAnimationFrame(frame);
  goHome();
};
$('resumeExam').onclick=()=>{
  const saved=readCheckpoint();
  if(saved) start(true,saved);
};
$('replay').onclick=()=>start(examMode);
$('next').onclick=()=>{
  if (phase!=='next' || !active()) return;
  index++;
  if (examMode) rememberExam();
  nextQuestion();
};
updateResumeButton();
$('drop').onclick=drop;
$('left').onclick=()=>{x=clamp(x-18,12,w-12);};
$('right').onclick=()=>{x=clamp(x+18,12,w-12);};
function aim(event) {
  const rect=canvas.getBoundingClientRect();
  x=clamp((event.clientX-rect.left)*w/rect.width,12,w-12);
}
canvas.addEventListener('pointermove',event=>{
  if (event.pointerType==='mouse' || dragging===event.pointerId) aim(event);
});
canvas.addEventListener('pointerdown',event=>{
  if (!earned || !event.isPrimary) return;
  dragging = event.pointerId;
  canvas.setPointerCapture(event.pointerId);
  aim(event);
});
canvas.addEventListener('pointerup',event=>{
  if (dragging!==event.pointerId) return;
  dragging = null;
  aim(event);
  drop();
});
canvas.addEventListener('lostpointercapture',()=>{ dragging=null; });
canvas.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft' || event.key==='ArrowRight') {
    event.preventDefault(); x=clamp(x+(event.key==='ArrowLeft'?-12:12),12,w-12);
  } else if (event.code==='Space' || event.key==='Enter') {event.preventDefault(); drop();}
});
const shareUrl = 'https://seeds-of-independence.vercel.app/';
$('shareLink').href = shareUrl;
for (const button of document.querySelectorAll('[data-open]')) button.addEventListener('click',()=>{
  if (button.dataset.open==='share') {
    $('qr').src = './api/qr';
  }
  $(button.dataset.open).showModal();
});
$('copy').onclick=async()=>{
  try { await navigator.clipboard.writeText(shareUrl); $('copy').textContent='복사 완료'; }
  catch { $('copy').textContent='게임 링크를 길게 눌러 복사하세요'; }
};


const soundButton = $('musicToggle');
let musicWanted = true;
try { musicWanted = localStorage.getItem('harvest-music') !== 'off'; } catch {}
let musicContext, musicBus, musicTimer, musicTime, musicStep = 0;
const melody = [62,null,67,69,67,null,64,null,62,64,67,null,69,67,64,null,
  62,null,64,67,71,null,69,null,67,64,62,null,59,62,null,null];
function pluck(time,note,gain,length) {
  const pitch = 440*2**((note-69)/12);
  const envelope = musicContext.createGain();
  envelope.gain.setValueAtTime(.0001,time);
  envelope.gain.exponentialRampToValueAtTime(gain,time+.023);
  envelope.gain.exponentialRampToValueAtTime(.0001,time+length);
  envelope.connect(musicBus);
  for (const [ratio,type] of [[1,'triangle'],[2,'sine'],[3.01,'sine']]) {
    const oscillator = musicContext.createOscillator(), partial = musicContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(pitch*ratio*1.011,time);
    oscillator.frequency.exponentialRampToValueAtTime(pitch*ratio,time+.12);
    partial.gain.value = ratio===1 ? .87 : .12/ratio;
    oscillator.connect(partial).connect(envelope);
    oscillator.start(time);
    oscillator.stop(time+length+.04);
    if (ratio===1) oscillator.onended=()=>envelope.disconnect();
  }
}
function scheduleMusic() {
  while (musicTime<musicContext.currentTime+.24) {
    const note=melody[musicStep];
    if(note!==null) pluck(musicTime,note,.23,1.55);
    if(musicStep%8===0) pluck(musicTime+.08,musicStep%16===0?50:55,.13,2.5);
    musicTime+=.49;
    musicStep=(musicStep+1)%melody.length;
  }
}
function setMusicButton() {
  soundButton.textContent=musicWanted ? '♪ 음악 켬' : '♪ 음악 끔';
  soundButton.setAttribute('aria-pressed',String(musicWanted));
}
async function startMusic() {
  const Audio=window.AudioContext || window.webkitAudioContext;
  if(!musicWanted || !Audio || document.hidden) return;
  try {
    if(!musicContext) {
      musicContext=new Audio();
      musicBus=musicContext.createGain();
      musicBus.gain.value=.18;
      musicBus.connect(musicContext.destination);
    }
    await musicContext.resume();
    if(!musicWanted || document.hidden || musicTimer || musicContext.state!=='running') return;
    musicTime=musicContext.currentTime+.07;
    scheduleMusic();
    musicTimer=setInterval(scheduleMusic,100);
  } catch {}
}
function pauseMusic() {
  clearInterval(musicTimer);
  musicTimer=undefined;
  if(musicContext?.state==='running') musicContext.suspend().catch(()=>{});
}
if(soundButton) {
  setMusicButton();
  soundButton.addEventListener('click',()=>{
    musicWanted=!musicWanted;
    try{localStorage.setItem('harvest-music',musicWanted?'on':'off');}catch{}
    setMusicButton();
    if(musicWanted) startMusic(); else pauseMusic();
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) pauseMusic(); else if(musicContext) startMusic();
  });
}

for (const decoration of document.querySelectorAll('canvas[data-fruit]')) {
  paintFruit(decoration.getContext('2d'),decoration.width/2,decoration.height/2,
    Number(decoration.dataset.fruit),decoration.width*.43);
}
