// All dimensions are in the same 1600 × 900 coordinate system as the slides.
(() => {
  const blue = '#7cc8ff', gold = '#ffbd61', ink = '#091627', white = '#f6f4ea';
  const series = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
  const g = (x, y, body, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
  const use = (name, x, y, size = 1) => g(x, y, `<use href="#${name}"/>`, size);
  const step = (index, body, style = '') =>
    `<g class="fragment ${style}" data-fragment-index="${index}">${body}</g>`;
  const line = (d, color = blue, width = 4, extra = '') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const dot = (x, y, radius = 6, color = blue) =>
    `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}"/>`;
  const label = (x, y, value, style = '', anchor = 'middle') =>
    `<text class="${style}" x="${x}" y="${y}" text-anchor="${anchor}">${value}</text>`;
  const arrow = (d, color = blue, width = 4, extra = '') =>
    line(d, color, width, `marker-end="url(#${color === gold ? 'tipGold' : 'tipBlue'})" ${extra}`);
  const longDash = 'stroke-dasharray="11 11"';
  const graphic = (name, description, body) => {
    document.querySelector('.' + name + ' .scene').innerHTML =
      `<svg viewBox="0 0 1600 900" role="img" aria-labelledby="desc-${name}">
        <desc id="desc-${name}">${description}</desc>${body}
      </svg>`;
  };

  // Reusable device drawings, with the origin on the centre of each route.
  const plate = `
    <path d="M-65 -1 0 -33 65 -1V13L0 46 -65 13Z" fill="url(#edge)" stroke="#82bde9"/>
    <path d="M-65 -1 0 -33 65 -1 0 32Z" fill="url(#metal)" stroke="#bbe2ff"/>
    <path d="M0 32v13" stroke="#88beeb"/>
    <path d="M-51 13l18 9" stroke="#bce8ff" stroke-width="4"/>`;
  const lock = `
    <path d="M-10 0v-10a10 10 0 0 1 20 0V0" fill="none" stroke="currentColor" stroke-width="4"/>
    <rect x="-16" y="-3" width="32" height="23" rx="4" fill="currentColor"/>
    <path d="M0 5v8" stroke="#0a1a2c" stroke-width="4"/>`;

  const defs = `
    <defs>
      <linearGradient id="metal" x2=".8" y2="1">
        <stop stop-color="#427aae"/><stop offset="1" stop-color="#17365c"/>
      </linearGradient>
      <linearGradient id="edge">
        <stop stop-color="#234977"/><stop offset=".5" stop-color="#15375b"/>
        <stop offset=".501" stop-color="#102543"/><stop offset="1" stop-color="#0b1c31"/>
      </linearGradient>
      <linearGradient id="screen" x2=".8" y2="1">
        <stop stop-color="#245581"/><stop offset="1" stop-color="#0e243e"/>
      </linearGradient>
      <linearGradient id="paper" x2=".3" y2="1">
        <stop stop-color="#ffe1a0"/><stop offset="1" stop-color="#ffa943"/>
      </linearGradient>
      ${[blue,gold].map((c,i) => `
        <marker id="tip${i ? 'Gold' : 'Blue'}" viewBox="0 0 22 22" refX="20" refY="11"
          markerUnits="userSpaceOnUse" markerWidth="22" markerHeight="22" orient="auto-start-reverse">
          <path d="M0 1 21 11 0 21 5 11Z" fill="${c}"/>
        </marker>`).join('')}
      <g id="padlock">${lock}</g>
      <g id="laptop" stroke-width="2.6" stroke-linejoin="round">
        <path d="M-72 29V-55Q-72 -63 -64 -63H64Q72 -63 72 -55V29Z" fill="#204060" stroke="#c9e6ff"/>
        <rect x="-62" y="-53" width="124" height="72" rx="2" fill="url(#screen)" stroke="#071525"/>
        <path d="M-72 29h144l17 20v6l-9 5H-80l-9-5v-6Z" fill="url(#metal)" stroke="#c9e6ff"/>
        <path d="M-89 49H89M-60 37H60" stroke="#7fabd2"/>
        <path d="M-22 49h44" stroke="#e1f4ff" stroke-width="5"/>
        <path d="M-38 -32l14 12-14 12M-12 -7H19" stroke="#98d7ff" stroke-width="5" fill="none"/>
      </g>
      <g id="server" stroke-width="2.5" stroke-linejoin="round">
        ${series(3, i => g(0, 29-i*45,`
          <path d="M-62 -14 30 -14 62 -32V11L30 29H-62Z" fill="url(#edge)" stroke="#acd5fa"/>
          <path d="M-62 -14 -30 -32H62L30 -14Z" fill="url(#metal)" stroke="#acd5fa"/>
          <path d="M30 -14V29" stroke="#acd5fa"/>
          ${dot(-43,7,5,'#c7e9ff')}${dot(-27,7,4,'#6497be')}
          <path d="M-6 7H16" stroke="#94c5ec" stroke-width="5"/>`))}
      </g>
      <g id="relay" stroke-width="2.6" stroke-linejoin="round">
        ${g(0,24,plate)}${g(0,-4,plate)}${g(0,-32,plate)}
        <path d="M-32 -32H32M17 -40l15 8-15 8M-18 -40 -32 -32 -18 -24" stroke="white" fill="none" stroke-width="4"/>
      </g>
      <g id="gateway" stroke-width="2.8" stroke-linejoin="round">
        ${g(0,30,plate)}
        <path d="M0 -76Q22 -58 53 -53V-14Q53 30 0 55Q-53 30 -53 -14V-53Q-22 -58 0 -76Z"
          stroke="#c3e6ff" fill="url(#screen)"/>
        <path d="M0 -60Q16 -47 41 -43V-14Q41 21 0 41Q-41 21 -41 -14V-43Q-16 -47 0 -60Z"
          stroke="#7ebffc" fill="none"/>
        <g color="#d5edff">${use('padlock',0,-12,1.12)}</g>
      </g>
      <g id="router" stroke-width="3">
        <path d="M-54 -9v-53M54 -9v-53" stroke="#c5e7ff" stroke-width="6"/>
        <path d="M-54 -15H54L70 9V35H-70V9Z" fill="url(#metal)" stroke="#bbdef5"/>
        <path d="M-70 9H70" stroke="#bbdef5"/>
        ${series(4,i=>dot(-52+i*16,22,4,'#e1f6ff'))}
        <path d="M21 22h32" stroke="#87c5ef" stroke-width="5"/>
      </g>
      <g id="mesh">
        ${line('M-54 -18 -6 -54 54 -19 44 38 -18 50 -54 -18 54 -19 -18 50 -6 -54 44 38',blue,3)}
        ${[[-54,-18],[-6,-54],[54,-19],[44,38],[-18,50]].map(([x,y])=>
          dot(x,y,13,'#c2e5ff')+dot(x,y,9,'#275884')).join('')}
      </g>
    </defs>`;
  document.body.insertAdjacentHTML('afterbegin',
    `<svg width="0" height="0" aria-hidden="true" style="position:absolute">${defs}</svg>`);

  // A static wire surface with a single message passing above it.
  function cover() {
    function point(u, v) {
      const x = 1600*u, a = u*6.28, b = v*3.1;
      const y = 521 + 485*v + 68*Math.sin(a*1.6-b+1) + 32*Math.sin(a*2.7+b+.2)
        - 115*Math.exp(-((u-.83)**2 + (v*.46-.1)**2)*33);
      return [Math.round(x), Math.round(y)];
    }
    const grid = series(47,j => {
      const row = series(81,i => point(i/80,j/46).join(',')+' ');
      return line('M'+row, '#67bcff',j%5 ? 1.3 : 2, `opacity="${.55-j*.008}"`);
    }) + series(81,i => {
      const col = series(47,j => point(i/80,j/46).join(',')+' ');
      return line('M'+col, '#4882bd',1.2,'opacity=".36"');
    });
    const path = 'M-12 602 213 550 482 633 712 507 937 548 1220 441 1428 552 1620 487';
    const nodes = [[213,550],[482,633],[712,507],[937,548],[1428,552]];
    const letter = `
      <path d="M-112 -70H112V70H-112Z" fill="#ec8c2f" stroke="#ffe0a2" stroke-width="4"/>
      <path d="M-112 70 0 -21 112 70Z" fill="url(#paper)" stroke="#ffdfa1" stroke-width="3"/>
      <path d="M-112 -70 0 25 112 -70Z" fill="#ffce76" stroke="#96511c" stroke-width="5"/>
      <path d="M-112 -70H112" stroke="#ffe9ba" stroke-width="5"/>`;
    document.querySelector('.landscape').innerHTML = `
      <svg viewBox="0 0 1600 900" role="img" aria-label="Wiadomość i ślad jej drogi przez sieć">
        ${grid}
        ${line(path,ink,10)}${line(path,gold,4,'stroke-dasharray="14 9"')}
        ${nodes.map(([x,y])=>dot(x,y,14,gold)+dot(x,y,9,ink)+dot(x,y,4,white)).join('')}
        ${line('M1220 448V675',gold,3,'stroke-dasharray="5 7"')}
        <ellipse cx="1220" cy="675" rx="72" ry="22" stroke="${gold}" stroke-width="2" fill="#122236"/>
        <ellipse cx="1220" cy="675" rx="41" ry="12" stroke="${gold}" stroke-width="3" fill="none"/>
        ${dot(1220,675,7,gold)}
        <g transform="translate(1220 446) skewY(-14)" stroke-linejoin="round">
          ${series(2,i=>line(`M-139 ${-48+i*28}h${-88-i*38}`,gold,4))}
          ${line('M-97 -56H127V84H-97Z',ink,12)}
          ${line('M-97 -56H127V84H-97Z',gold,3)}
          ${letter}
        </g>
      </svg>`;
  }
  cover();

  // Observers around an independent, ordinary forum post.
  const eye = `
    <path d="M-65 0Q0 -79 65 0Q0 79 -65 0Z" fill="url(#metal)" stroke="#bce3ff" stroke-width="3"/>
    ${dot(0,0,26,blue)}${dot(0,0,17,ink)}${dot(7,-7,6,white)}`;
  graphic('perspectives','Wpis na forum z perspektywy czytelnika, serwisu i operatora sieci.',`
    ${line('M315 477H536')}
    ${g(235,477,eye,1.15)}
    ${label(235,591,'Czytelnik','name')}
    ${label(235,641,'widzi podpis','sub')}
    ${label(235,695,'„kormoran”','mono amber')}
    <path d="M536 359H1064V573H644L588 621V573H536Z" fill="url(#screen)" stroke="#77b8ec" stroke-width="3"/>
    ${label(583,429,'kormoran','mono amber','start')}
    ${line('M583 455H1017','#5c8cb5',2)}
    ${label(583,524,'Kiedy są zajęcia?','large','start')}
    ${step(0,`
      ${line('M1064 426H1100Q1123 426 1123 403V343Q1123 320 1146 320H1230')}
      ${use('server',1281,320,.82)}
      ${label(1333,438,'Serwis','name')}
      ${label(1333,485,'rozpoznaje konto','sub')}
      ${label(1370,333,'K17','mono amber big','start')}`)}
    ${step(1,`
      ${line('M1064 514H1100Q1123 514 1123 537V594Q1123 617 1146 617H1227')}
      ${use('mesh',1281,617,.82)}
      ${label(1370,629,'HTTPS','mono sky','start')}
      ${label(1333,723,'Operator sieci','name')}
      ${label(1333,767,'obserwuje połączenie','sub')}
      ${label(1333,816,'10:21 UTC → 192.0.2.8','mono amber')}`)}
  `);

  const home = (y, who) => g(0,y,`
    ${line('M196 -39 323 0 169 39','#6093be',3)}
    ${use('laptop',150,-39,.54)}
    <rect x="131" y="12" width="38" height="65" rx="7" stroke="#b7ddff" fill="url(#metal)" stroke-width="3"/>
    ${dot(150,66,3,white)}
    ${use('router',350,0,.9)}
    ${label(350,82,'Router '+who,'sub')}
    ${label(181,-98,'Abonent '+who,'name')}`);
  const publicIp = (y,port) =>
    step(0,label(897,y,'198.51.100.10','mono','start')) +
    step(1,label(897 + 13*19.2,y,':'+port,'mono amber','start'));
  const routeA = 'M413 472H567Q597 472 616 494L714 604';
  const outA = 'M838 604 916 519Q936 497 964 497H1300Q1325 497 1344 518L1378 555';
  graphic('nat','Urządzenia dwóch abonentów przechodzą przez domowe routery i wspólny CGNAT do serwera.',`
    ${line(routeA)}${arrow(outA)}
    ${line('M413 762H567Q597 762 616 740L714 630')}
    ${arrow('M838 630 916 715Q936 737 964 737H1300Q1325 737 1344 716L1378 679')}
    ${step(1,line(routeA,gold,7,'class="draw"')+arrow(outA,gold,7,'class="draw"')+line('M84 395V557',gold,6))}
    ${home(472,'A')}${home(762,'B')}
    ${use('relay',775,617,1.16)}
    ${label(775,492,'CGNAT','name')}${label(775,754,'Operator','sub')}
    ${use('server',1453,617)}
    ${label(1453,751,'WWW','name')}
    ${publicIp(470,'51824')}${publicIp(792,'53110')}
  `);

  // A fixed baseline preserves the spatial reference across network views.
  const ends = `
    ${use('laptop',168,389)}${use('server',1436,397)}
    ${label(168,523,'Klient','name')}${label(1436,523,'Serwis WWW','name')}`;
  function https() {
    return `<g class="tls-line" color="${blue}">
      ${line('M168 300V252H692M908 252H1436V297',blue,3)}
      ${dot(168,300)}${dot(1436,297)}
      ${use('padlock',734,249,.85)}${label(823,263,'HTTPS','mono sky')}
    </g>`;
  }
  function logIp(ip) {
    return `<g class="logged">
      ${label(1518,582,'IP w logu WWW','sub','end')}
      ${label(1518,630,ip,'mono amber','end')}
      ${line(`M${1518-ip.length*19.2} 645H1518`,gold,3)}
    </g>`;
  }
  const tunnel = `
    <g class="sleeve">
    <path d="M240 331H974V447H247Z" fill="#2874ba" fill-opacity=".29"/>
    ${line('M240 331H974M247 447H974',blue,3)}
    <ellipse cx="974" cy="389" rx="18" ry="58" fill="#234c75" stroke="${blue}" stroke-width="3"/>
    ${label(726,315,'Tunel VPN','sky')}
    </g>
    ${use('gateway',974,389)}
    ${label(974,523,'Brama VPN','name')}`;
  const vpn = `
    ${line('M241 389H433M532 389H1041')}
    <g class="beyond">
      ${arrow('M1041 389H1362')}
    </g>
    ${label(484,523,'Operator dostępu','name')}`;
  const endpoint = label(484,581,'Cel  203.0.113.20','mono sky');
  const wireguard = `
    <g class="encapsulation">
      ${label(80,773,'WireGuard','body','start')}
      ${label(446,683,'Nagłówki zewnętrzne','sub')}
      ${label(1040,683,'Zaszyfrowany pakiet wewnętrzny','sub')}
      <rect x="274" y="709" width="1090" height="102" fill="#163456" stroke="${blue}" stroke-width="3"/>
      ${line('M446 709V811M618 709V811',blue,3)}
      ${label(360,773,'IP','mono big')}${label(532,773,'UDP','mono big')}
    </g>
    <g class="packet">
      <path d="M636 722H1350V798H636Z" fill="url(#metal)" stroke="#bce6ff" stroke-width="2.5"/>
      ${label(993,772,'Pakiet IP z danymi TLS','mono')}
    </g>`;
  graphic('vpn','HTTPS łączy przeglądarkę z serwisem. Osłona VPN kończy się przy bramie.',`
    ${https()}${vpn}${step(0,tunnel + endpoint)}${use('mesh',484,389,.78)}${ends}
    ${step(1,wireguard,'rise')}
    ${step(2,`
      ${line('M1031 316h26v146h-26',gold,5)}
      ${label(1082,341,'Koniec VPN','amber','start')}
      ${arrow('M1078 389H1362',gold,5)}
      ${label(1210,442,'Dalej TLS','mono amber')}
      ${logIp('203.0.113.20')}
      ${label(690,772,'Za bramą VPN','name amber','end')}
      ${arrow('M726 760H777',gold,4)}`,'decap')}
  `);

  graphic('post','Widoczność żądania u operatora, na bramie i w serwisie, dla HTTPS oraz HTTP.',`
    ${https()}${vpn}${tunnel}${use('mesh',484,389,.78)}${ends}
    <g class="prompts">
      ${label(800,694,'POST /wiadomosci','mono amber huge')}
      ${label(800,791,'Co widzi operator? Co widzi brama VPN? Co zapisze serwis?','large')}
    </g>
    ${step(0,`
      ${[484,974,1400].map(x=>line(`M${x} 553v50`,'#6594bb',3)+dot(x,603)).join('')}
      ${label(484,676,'Połączenie','large')}${label(484,738,'z bramą VPN','large')}
      ${label(974,676,'IP klienta','large')}${label(974,738,'i IP celu','large')}
      ${label(1400,676,'IP wyjścia','large')}${label(1400,738,'i treść żądania','large')}
      ${label(1400,807,'POST /wiadomosci','mono amber')}`,'answers')}
    ${step(1,`
      ${label(800,263,'HTTP','mono amber big')}
      ${arrow('M1041 389H1362',gold,6,longDash)}
      ${label(1201,355,'POST /wiadomosci','mono amber')}
      ${label(974,807,'+ treść żądania','amber')}`,'plain')}
  `);

  const relays = [484,800,1116];
  const edges = ['M242 389H386','M550 389H702','M866 389H1018','M1182 389H1360'];
  const tor = https() + edges.map(d=>arrow(d)).join('') + ends +
    relays.map((x,i)=>use('relay',x,389)+label(x,523,['Guard','Middle','Exit'][i],'name')+
      label(x,572,['węzeł wejściowy','węzeł pośredni','węzeł wyjściowy'][i],'sub')).join('');
  const focus = i => `
    ${line(`M${relays[i]-84} 369a86 86 0 0 1 168 0M${relays[i]-84} 409a86 86 0 0 0 168 0`,gold,5)}`;
  function neighbours(i, title) {
    return focus(i) + arrow(edges[i],gold,6) + arrow(edges[i+1],gold,6) +
      line(`M${relays[i]} 601v84`,gold,3) + dot(relays[i],685,7,gold) +
      label(relays[i],762,title,'large amber');
  }
  graphic('circuit','Trzy przekaźniki Tora między klientem i serwisem HTTPS.',
    tor + step(0,neighbours(0,'Zna IP klienta'),'guard-only') +
    step(1,neighbours(1,'Zna Guard i Exit'),'guard-only') +
    step(2,neighbours(2,'Zna cel połączenia')+logIp('192.0.2.30')));


  // Zoom in from the browser to the headers used for forwarding.
  const box = (x,y,w,h,stroke=blue,fill='#112e4c') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" stroke="${stroke}" stroke-width="3" fill="${fill}"/>`;
  const phase = (i,body) => step(i,body,'phase');
  const prompt = body => `<g class="opening">${body}</g>`;
  graphic('headers','Żądanie HTTP chronione przez TLS, porty TCP i adresy IP.',`
    ${label(80,270,'Przeglądarka','name','start')}
    ${label(1520,270,'Serwis WWW','name','end')}
    ${arrow('M80 306H1520')}
    ${box(939,433,560,130,gold,'#302c29')}
    ${label(1219,515,'POST /wiadomosci','mono big amber opening')}
    ${step(0,`
      ${box(738,408,782,180)}
      ${label(830,513,'TLS','mono sky big')}
      <rect x="925" y="426" width="575" height="144" rx="8" fill="url(#cipher)"/>
      <g color="${white}">${use('padlock',1000,496,1.3)}</g>
      ${label(1254,512,'Dane zaszyfrowane','name')}`)}
    ${step(1,`
      ${box(392,408,336,180)}
      ${label(560,478,'TCP','mono sky big')}
      ${label(560,541,'51824 → 443','mono')}`,'rise')}
    ${step(2,`
      ${box(80,408,302,180)}
      ${label(231,478,'IP','mono sky big')}
      ${label(231,541,'→ 192.0.2.80','mono')}`,'rise')}
    ${prompt(label(800,747,'Co z tego odczyta operator sieci?','large'))}
    ${phase(0,label(800,747,'TLS chroni ścieżkę, nagłówki HTTP i treść.','large'))}
    ${phase(1,label(800,747,'Porty TCP wskazują oba końce połączenia.','large'))}
    ${phase(2,line('M80 608v32H728v-32',gold,5)+
      label(800,747,'Adresy i porty widać na tym odcinku sieci.','large'))}
  `);

  const returningRoute = tor.replace(/d="M(\d+) 389H(\d+)"/g,'d="M$2 389H$1"');
  const wrap = (i,name) => {
    const x = 82+i*169, y=620+i*25, w=861-i*211, h=207-i*50;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="none"
        stroke="${['#67baf8','#88c9f8','#cae7ff'][i]}" stroke-width="4"
        stroke-dasharray="${['none','16 9','4 8'][i]}"/>${label(x+86,736,name,'mono sky')}`;
  };
  graphic('reply','Odpowiedź wraca od serwisu przez Exit, Middle i Guard do klienta.',`
    ${returningRoute}
    <g class="encrypted">${box(592,690,202,67,gold,gold)}
      ${label(693,736,'TLS','mono dark big')}</g>
    ${prompt(label(1010,707,'Serwis wysyła','large','start')+label(1010,771,'odpowiedź HTTPS.','large','start'))}
    ${['Exit','Middle','Guard'].map((node,i)=>
      step(i,wrap(2-i,node),'wrapping')+
      phase(i,focus(2-i)+label(1010,707,node,'large amber','start')+
        label(1010,771,'dodaje warstwę.','large','start'))).join('')}
    ${phase(3,label(1010,707,'Klient usuwa','large','start')+
      label(1010,771,'warstwy G, M, E.','large','start')+line('M90 552H246',gold,6))}
    ${phase(4,label(1010,707,'Przeglądarka','large','start')+label(1010,771,'odszyfrowuje TLS.','large','start')+
      box(195,652,705,145,gold,gold)+label(548,742,'HTTP/1.1 201 Created','mono dark huge'))}
  `);

  graphic('cookie','Serwis ustawia cookie P7. Po zmianie adresu ten sam profil wysyła je ponownie.',`
    ${use('laptop',194,390,1.13)}${use('server',1390,390,1.1)}
    ${label(194,528,'Profil','name')}${label(1390,528,'Serwis','name')}
    ${prompt(arrow('M308 390H1287')+label(800,343,'GET /','mono big'))}
    ${phase(0,arrow('M1287 390H308',gold,6,'class="draw inbound"')+label(800,343,'Set-Cookie: demo=P7','mono amber big'))}
    ${phase(1,arrow('M308 390H1287',gold,6,'class="draw"')+label(800,343,'Cookie: demo=P7','mono amber big'))}
    ${phase(2,arrow('M308 390H1287',blue,5,'class="draw"')+label(800,343,'GET /   bez cookie','mono big'))}
    ${phase(3,arrow('M1287 390H308',gold,6,'class="draw inbound"')+label(800,343,'Set-Cookie: demo=P9','mono amber big'))}
    ${label(800,534,'IP widoczne w serwisie','sub')}
    <g class="prior">${label(800,606,'198.51.100.10','mono big')}</g>
    ${step(1,label(800,606,'203.0.113.20','mono big amber'),'changed')}
    ${step(0,label(194,606,'P7','mono big amber'),'stored')}
    ${phase(0,label(1390,606,'P7 → 1','mono big'))}
    ${phase(1,label(1390,606,'P7 → 2','mono big'))}
    ${phase(3,label(1390,606,'P9 → 1','mono big')+label(194,606,'P9','mono big amber'))}
    ${prompt(label(800,788,'Pierwsza wizyta w czystym profilu.','large'))}
    ${['Serwis nadaje identyfikator. Przeglądarka go zapisuje.','Włączamy VPN. Które pole przetrwało zmianę trasy?',
      'Usuwamy cookie. Jaką wartość pokaże licznik?','Ten sam adres IP, nowy identyfikator.'].map((s,i)=>phase(i,label(800,788,s,'large'))).join('')}
  `);

  graphic('bitcoin','Wejście B wydaje wyjście numer 1 z transakcji A. Różnica sum stanowi opłatę.',`
    ${label(89,298,'Transakcja A','large','start')}
    ${label(89,356,'Wyjścia','sub','start')}
    ${label(90,452,'0','mono sky big','start')+label(430,452,'40 000 sat','mono big','end')}
    ${label(90,593,'1','mono sky big','start')+label(430,593,'60 000 sat','mono big','end')}
    ${label(770,298,'Transakcja B','large','start')}
    ${label(770,356,'Jedyne wejście','sub','start')}
    ${box(767,524,230,110)}
    ${label(882,594,'A : 1','mono big')}
    ${prompt(label(800,776,'Które wyjście wydaje transakcja B?','large'))}
    ${step(0,box(73,524,391,110,gold,'none')+arrow('M466 579H761',gold,6,'class="draw"')+
      label(613,534,'60 000 sat','mono amber'))}
    ${phase(0,label(800,776,'A wskazuje transakcję, 1 wybiera jej drugie wyjście.','large'))}
    ${step(1,label(1210,356,'Wyjścia','sub','start')+
      arrow('M997 579C1090 579 1100 438 1190 438')+arrow('M997 579H1190')+
      label(1210,452,'45 000 sat','mono big','start')+label(1210,593,'14 000 sat','mono big','start'))}
    ${phase(1,label(800,776,'Gdzie podziało się 1 000 sat?','large'))}
    ${phase(2,label(800,776,'60 000 − (45 000 + 14 000) = 1 000 sat opłaty','mono big amber'))}
    ${phase(3,line('M1452 472h58V690H1110v25',gold,4,longDash)+
      label(800,772,'Ewidencja usługi przypisuje wpłatę do konta Z3.','large amber')+
      label(800,832,'Która informacja pochodzi spoza łańcucha bloków?','sub'))}
  `);


  // The browser starts with TLS, adds three layers, then the relays remove them.
  graphic('layers','Warstwy wokół danych TLS w kierunku serwisu WWW.',`
    ${tor}
    <rect x="592" y="690" width="202" height="67" rx="8" fill="url(#paper)"/>
    ${label(693,736,'TLS','mono dark big')}
    ${prompt(label(1010,707,'Od którego klucza','large','start')+label(1010,771,'zacznie klient?','large','start'))}
    ${['Exit','Middle','Guard'].map((node,i)=>
      step(i,wrap(2-i,node),'layer-'+i)+
      phase(i,label(1010,707,'Klient dodaje','large','start')+
        label(1010,771,'warstwę '+node+'.','large amber','start'))).join('')}
    ${['Guard','Middle','Exit'].map((node,i)=>
      phase(i+3,focus(i)+label(1010,707,node,'large amber','start')+
        label(1010,771,'usuwa warstwę.','large','start'))).join('')}`);

  const hub = (x,y) => dot(x,y,45,'#173459')+dot(x,y,35,blue)+dot(x,y,28,ink)+dot(x,y,14,blue);
  graphic('onion','Klient zaprasza usługę przez punkt wprowadzający. Oba obwody łączą się w punkcie spotkania.',`
    <g class="intro">${label(800,275,'Punkt wprowadzający','name')}${use('relay',800,364,.8)}</g>
    ${use('laptop',185,563,1.14)}${use('server',1415,574,1.12)}
    ${label(185,705,'Klient','name')}${label(1415,705,'Usługa onion','name')}
    ${step(0,`
      ${hub(800,628)}${label(800,744,'Punkt spotkania','large')}
      ${label(800,795,'rendezvous point','sub')}
      ${arrow('M269 563C397 755 593 733 748 631',blue,6,'class="draw"')}
      ${label(509,635,'Obwód klienta','sky')}`)}
    ${step(0,`
      ${arrow('M243 475Q436 281 741 364',gold,4,longDash)}
      ${arrow('M860 364Q1164 281 1357 475',gold,4,longDash)}
      ${label(800,479,'Zaproszenie','amber')}`,'invite')}
    ${step(1,`
      ${arrow('M1345 563C1203 755 1007 733 852 631',blue,6,'class="draw inbound"')}
      ${label(1091,635,'Obwód usługi','sky')}`)}
  `);

  const ticks = y => line(`M474 ${y}H1500`,'#7595b8',3)+
    series(18,i=>line(`M${474+60*i} ${y-8}v16`,'#7595b8',3));
  const pin = (x,y) => dot(x,y,20,gold)+dot(x,y,12,ink)+dot(x,y,6,gold);
  graphic('clocks','Porównanie zegarów po ujednoliceniu stref i zastosowaniu niezależnie zmierzonej poprawki.',`
    ${label(80,338,'Aplikacja','name','start')}
    ${label(80,385,'Publikacja nr 417','sub','start')}
    ${label(80,568,'Sieć uczelni','name','start')}
    ${label(80,615,'Połączenie z bramą VPN','sub','start')}
    ${ticks(344)}${ticks(574)}
    ${pin(774,344)}
    ${label(774,295,'12:04:08 UTC','mono big amber')}
    <g class="clock-point">
      ${pin(1134,574)}
      ${label(1134,643,'13:04:14 CET','mono big amber original')}
      ${step(0,label(1134,643,'12:04:14 UTC','mono big amber'),'utc')}
      ${step(1,label(1134,643,'12:04:08 UTC','mono big amber'))}
    </g>
    ${step(0,`
      ${line('M774 376V550M1134 376V550','#93b3cd',3,longDash)}
      ${line('M778 458H1130',blue,4,'marker-start="url(#tipBlue)" marker-end="url(#tipBlue)"')}
      ${label(954,430,'6 s','mono sky big')}`,'delta')}
    ${step(1,`
      ${line('M774 370V548',gold,4,longDash)}
      ${label(774,693,'Zapis pierwotny  13:04:14 CET','sub')}
      ${label(80,811,'Porównanie z niezależnym zegarem UTC','sub','start')}
      ${label(1518,811,'Zegar spieszył się o 6 s','large amber','end')}`,'correction')}
    ${step(2,`
      ${dot(714,574,14,white)}${dot(834,574,14,white)}
      ${line('M714 549V508H834V549M834 508H992','#e6f4ff',3)}
      ${label(1018,520,'Dwa inne połączenia','name','start')}`)}
  `);

  graphic('pdf','Pole Author mogło zostać skopiowane ze wzoru.',`
    ${[380,1220].map((x,i)=>g(x,449,`
      <path d="M-279 -154H207L279 -82V172H-279Z M207 -154V-82H279" stroke="${blue}" fill="#112e4c" stroke-width="3"/>
      ${label(-236,-53,i?'zalacznik.pdf':'wzor.pdf','mono sky big','start')}
      ${line('M-236 -10H236',blue,2)}
      ${label(-236,54,'Author','sub','start')}
      ${label(-236,119,'Pracownia 204','mono big','start')}`)).join('')}
    ${prompt(label(800,755,'Dwa dokumenty. Ilu autorów?','large'))}
    ${step(0,arrow('M660 553H933',gold,6,'class="draw"')+
      label(800,507,'Kopia?','name amber')+
      label(800,755,'Program mógł zachować pole ze wzoru.','large'))}
  `);
  const house = `
    <path d="M-51 -6v56H51V-6L0 -47Z" fill="url(#metal)" stroke="#cae8ff" stroke-width="3"/>
    ${line('M-67 1 0 -57 67 1','#cae8ff',6)}
    <path d="M-30 50V5H-2V50M12 5H34V26H12Z" fill="#122840" stroke="${blue}" stroke-width="3"/>`;
  const office = `
    <path d="M-49 57V-66H18V-22H52V57Z" fill="url(#metal)" stroke="#cae8ff" stroke-width="3"/>
    ${series(4,i=>line(`M-36 ${i*26-46}h41`,blue,8,'stroke-dasharray="9 7"'))}
    ${line('M18 -22V57M31 -5V43',blue,6,'stroke-dasharray="10 9"')}`;
  graphic('history','Dwa łącza i informacja o kliencie VPN zestawione z czasem dostępu do kont.',`
    ${g(154,352,house)}${g(154,621,office)}
    ${label(249,366,'Łącze domowe','name','start')}${label(249,635,'Sieć pracodawcy','name','start')}
    ${arrow('M583 352H622Q645 352 660 371L741 462')}
    ${arrow('M583 621H622Q645 621 660 602L741 512')}
    <circle cx="839" cy="487" r="85" fill="url(#screen)" stroke="${blue}" stroke-width="3"/>
    ${label(839,518,'?','question unknown')}
    ${step(3,`
      ${use('gateway',839,487,.86)}
      ${label(839,636,'Ten sam klient','large amber')}
      ${label(839,698,'usługi VPN','large amber')}`)}
    ${step(4,`
      ${line('M1060 309V712','#4d7193',2)}
      <circle cx="1303" cy="487" r="83" fill="url(#screen)" stroke="${blue}" stroke-width="3"/>
      ${series(12,i=>`<path d="M1303 418v11" stroke="${blue}" stroke-width="4" transform="rotate(${i*30} 1303 487)"/>`)}
      ${line('M1303 436V487L1340 502',white,6)}${dot(1303,487,7,gold)}
      ${label(1303,636,'Zbliżone czasy','large')}${label(1303,698,'dostępu do kont','large')}`,'rise')}
  `);

  function track(y,left,right,first,second) {
    return `
      ${line(`M408 ${y}H1496`,'#6497be',3)}
      ${[460,1010].map(x=>dot(x,y,12,blue)+dot(x,y,6,ink)).join('')}
      ${label(80,y-7,left,'name','start')}${label(80,y+40,right,'sub','start')}
      ${label(460,y+68,first,'name','start')}${label(1010,y+68,second,'name','start')}`;
  }
  graphic('forum','Pseudonim na forach oraz zestawienie materiału z laptopa i konta pocztowego.',`
    ${track(326,'Wpisy','na forach','Wpis o Silk Road','Późniejsze ogłoszenie')}
    ${label(460,284,'altoid','mono big','start')}
    ${step(2,`
      ${label(1010,284,'altoid','mono big','start')}
      ${line('M460 296h149M1010 296h149',gold,5)}
      ${label(1010,447,'Adres e-mail powiązany','amber','start')}
      ${label(1010,489,'z Ulbrichtem','amber','start')}`)}
    ${step(3,`
      ${track(616,'Materiały','z akt','Zapis rozmowy DPR','Plan podróży w poczcie')}
      ${label(460,574,'Laptop','sky','start')}${label(1010,574,'Konto pocztowe','sky','start')}
      ${label(460,736,'o podróży','name','start')}${label(1010,736,'Ulbrichta','name','start')}`,'rise')}
  `);

  graphic('harvard','Przybliżony czas odbioru wiadomości oraz nieokreślona chwila użycia Tora wcześniej tego poranka.',`
    <defs>
      <pattern id="interval" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        ${line('M0 0V14',blue,6)}
      </pattern>
    </defs>
    ${line('M82 415H1518','#7799bd',3)}
    <rect x="126" y="392" width="800" height="46" fill="#132f4d"/>
    <rect x="126" y="392" width="800" height="46" fill="url(#interval)"/>
    ${label(526,360,'W tych godzinach student użył Tora','name')}
    ${label(526,485,'Dokładna chwila nieznana','sub')}
    ${pin(1270,415)}
    ${label(1270,360,'Około 8:30','mono big amber')}
    ${label(1270,485,'Odbiór e-maili','sub')}
    ${step(0,`
      ${label(80,582,'Nadawca użył Guerrilla Mail przez Tor.','name','start')}
      ${label(80,636,'Eldo Kim korzystał z Tora w uczelnianym Wi-Fi w poprzedzających godzinach.','body','start')}`)}
    ${step(1,label(80,745,'Wieczorem Kim przyznał się do autorstwa wiadomości.','large amber','start'),'rise')}
  `);
})();
