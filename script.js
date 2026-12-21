// Анимации из исходных последовательностей Figma.
const sequences = {
  "board": [
    [
      1,
      1,
      300
    ],
    [
      2,
      1,
      300
    ],
    [
      3,
      1,
      300
    ],
    [
      4,
      1,
      300
    ],
    [
      5,
      1,
      300
    ],
    [
      6,
      1,
      300
    ],
    [
      7,
      1,
      300
    ],
    [
      8,
      1,
      300
    ]
  ],
  "paddler": [
    [
      1,
      1,
      500
    ],
    [
      2,
      1,
      500
    ],
    [
      3,
      1,
      300
    ]
  ],
  "paddle-water": [
    [
      1,
      1,
      300
    ],
    [
      2,
      1,
      300
    ],
    [
      3,
      1,
      300
    ],
    [
      4,
      1,
      200
    ],
    [
      5,
      1,
      300
    ],
    [
      6,
      1,
      200
    ],
    [
      7,
      1,
      200
    ]
  ],
  "traveler": [
    [
      1,
      300,
      300
    ],
    [
      2,
      300,
      300
    ],
    [
      3,
      1,
      300
    ],
    [
      4,
      1,
      300
    ],
    [
      5,
      1,
      300
    ],
    [
      6,
      1,
      300
    ],
    [
      7,
      1,
      300
    ],
    [
      8,
      1,
      300
    ]
  ],
  "swimmer": [
    [
      1,
      1,
      100
    ],
    [
      2,
      1,
      100
    ],
    [
      3,
      1,
      100
    ],
    [
      4,
      1,
      300
    ],
    [
      5,
      1,
      300
    ],
    [
      6,
      1,
      100
    ],
    [
      7,
      1,
      100
    ],
    [
      8,
      1,
      100
    ],
    [
      9,
      800,
      100
    ]
  ]
};
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
const filename = (name,k) => 'assets/animation/' + name + '-' + String(k).padStart(2,'0') + '.png';

document.querySelectorAll('[data-animation]').forEach(async box => {
  const name=box.dataset.animation, seq=sequences[name];
  if (!seq || motionPreference.matches) return;
  const first=box.querySelector('img');
  const second=first.cloneNode();
  first.style.opacity='1'; second.style.opacity='0';
  box.append(second);
  const loaded=await Promise.all(seq.map(([k])=>new Promise(resolve=>{
    const img=new Image(); img.onload=()=>resolve(true); img.onerror=()=>resolve(false); img.src=filename(name,k);
  })));
  if (!loaded.every(Boolean)) { second.remove(); return; }
  let visible=false, index=0, current=first, next=second;
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;});
  observer.observe(box);
  while (box.isConnected) {
    if (!visible || document.hidden || motionPreference.matches) { await wait(250); continue; }
    const [,delay,duration]=seq[index];
    await wait(delay);
    const upcoming=(index+1)%seq.length;
    next.src=filename(name,seq[upcoming][0]);
    next.style.transition='none'; current.style.transition='none';
    next.style.opacity='0'; current.style.opacity='1';
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    next.style.transition='opacity '+duration+'ms linear';
    current.style.transition='opacity '+duration+'ms linear';
    next.style.opacity='1'; current.style.opacity='0';
    await wait(duration+15);
    [current,next]=[next,current]; index=upcoming;
  }
});

