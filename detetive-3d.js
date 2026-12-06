export function criarTabuleiroDetetive(T, host, config) {
  const { lugares, passagens, desenharLugar, avatar, animar, rotulo, selecionar, olharOraculo } = config;
  const posicoes = [0, 1, 2, 3, 4, 7, 8, 12, 13, 14, 15];
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = T.SRGBColorSpace;
  const canvas = renderer.domElement;
  host.append(canvas);

  const scene = new T.Scene();
  scene.background = new T.Color('#100d20');
  const camera = new T.PerspectiveCamera(35, 1, .1, 120);
  scene.add(new T.HemisphereLight('#fff2cb', '#6a457a', 2.25));
  const light = new T.DirectionalLight('#ffe4b6', 2.25);
  light.position.set(-5, 9, 3);
  scene.add(light);

  const material = (color, options) => new T.MeshStandardMaterial({ color, roughness: .72, ...options });
  function mesh(geometry, surface, x, y, z) {
    const object = new T.Mesh(geometry, surface);
    object.position.set(x, y, z);
    scene.add(object);
    return object;
  }
  const box = (w, h, d, surface, x, y, z) => mesh(new T.BoxGeometry(w, h, d), surface, x, y, z);
  const wood = material('#4c2b3a');
  const gold = material('#b98a52', { metalness: .46 });
  mesh(new T.CylinderGeometry(12.5, 12.2, .55, 72), material('#4c251e'), 0, -.88, 0);
  mesh(new T.CylinderGeometry(11.95, 11.95, .05, 72), gold, 0, -.58, 0);
  mesh(new T.CylinderGeometry(11.78, 11.78, .08, 72), material('#7b4b33'), 0, -.56, 0);
  box(16.1, .5, 13.55, wood, 0, -.36, 0);
  box(16.15, .08, 13.57, gold, 0, -.095, 0);
  box(15.97, .07, 13.37, material('#e4d9e6'), 0, -.035, 0);
  const tileLine = material('#c4afc4');
  for (let i = 1; i < 16; i++) box(.025, .012, 13.36, tileLine, -8 + i, .006, 0);
  for (let i = 1; i < 13; i++) box(15.96, .012, .025, tileLine, 0, .006, -6.7 + i);
  function cell(index) {
    return [(index % 4 - 1.5) * 3.85, (Math.floor(index / 4) - 1.5) * 3.18];
  }

  const targets = [];
  const tiles = lugares.map(([icon, name], index) => {
    const [x, z] = cell(posicoes[index]);
    const art = document.createElement('canvas');
    art.width = 360;
    art.height = 340;
    const context = art.getContext('2d');
    desenharLugar(context, index, 0, 0, art.width, art.height);
    const gradient = context.createLinearGradient(0, 0, 0, 110);
    gradient.addColorStop(0, 'rgba(13, 8, 30, .94)');
    gradient.addColorStop(1, 'rgba(13, 8, 30, 0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 360, 110);
    context.fillStyle = '#fff5df';
    context.font = 'bold 22px Nunito, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(icon + ' ' + name, 180, 38, 325);
    const texture = new T.CanvasTexture(art);
    texture.colorSpace = T.SRGBColorSpace;
    const base = material('#634358', { emissive: '#d9af58', emissiveIntensity: 0 });
    const tile = box(3.48, .28, 2.86, base, x, .13, z);
    tile.userData.room = index;
    const top = mesh(new T.PlaneGeometry(3.25, 2.62), new T.MeshBasicMaterial({ map: texture }), x, .281, z);
    top.rotation.x = -Math.PI / 2;
    top.userData.room = index;
    targets.push(tile, top);
    const rune = rotulo(T, passagens[index] == null ? '✦ ' + String(index + 1).padStart(2, '0') : '✦ Passagem', '#edcbff');
    rune.position.set(x, .79, z + .84);
    rune.scale.set(2.05, .51, 1);
    rune.visible = false;
    scene.add(rune);
    return { base, rune };
  });

  const oracleX = 0, oracleZ = 0;
  const altar = mesh(new T.CylinderGeometry(1.2, 1.48, .4, 8), gold, oracleX, .19, oracleZ);
  const pedestal = mesh(new T.CylinderGeometry(.83, .94, .48, 8), wood, oracleX, .58, oracleZ);
  const crystal = mesh(new T.SphereGeometry(.83, 32, 24), material('#ac77ff', {
    emissive: '#6b32d5', emissiveIntensity: 1.05, metalness: .18, roughness: .28
  }), oracleX, 1.63, oracleZ);
  const ring = mesh(new T.TorusGeometry(.98, .025, 8, 48), new T.MeshBasicMaterial({ color: '#efca81' }), oracleX, 1.27, oracleZ);
  ring.rotation.x = Math.PI / 2;
  for (const object of [altar, pedestal, crystal, ring]) {
    object.userData.oracle = true;
    targets.push(object);
  }
  const oracleLight = new T.PointLight('#b06bff', 12, 5, 2);
  oracleLight.position.set(oracleX, 1.7, oracleZ);
  scene.add(oracleLight);

  const messageSheet = document.createElement('canvas');
  messageSheet.width = 768;
  messageSheet.height = 216;
  const messageInk = messageSheet.getContext('2d');
  const messageTexture = new T.CanvasTexture(messageSheet);
  messageTexture.colorSpace = T.SRGBColorSpace;
  const message = new T.Sprite(new T.SpriteMaterial({ map: messageTexture, transparent: true, depthTest: false }));
  message.position.set(0, 3.1, 0);
  message.scale.set(5.9, 1.66, 1);
  message.renderOrder = 5;
  scene.add(message);
  let previousMessage = '';
  function narrar(text) {
    if (!text || text === previousMessage) return;
    previousMessage = text;
    messageInk.clearRect(0, 0, 768, 216);
    messageInk.beginPath();
    messageInk.roundRect(4, 4, 760, 208, 25);
    messageInk.fillStyle = '#321d59';
    messageInk.fill();
    messageInk.strokeStyle = '#c59af9';
    messageInk.lineWidth = 5;
    messageInk.stroke();
    messageInk.fillStyle = '#ffd890';
    messageInk.font = 'bold 25px Nunito, sans-serif';
    messageInk.fillText('ORÁCULO DO VALE', 30, 43);
    messageInk.fillStyle = '#fff8eb';
    messageInk.font = 'bold 31px Nunito, sans-serif';
    const rows = [''];
    for (const word of text.split(/\s+/)) {
      const last = rows.length - 1;
      const next = [rows[last],word].filter(Boolean).join(' ');
      if (rows[last] && messageInk.measureText(next).width > 704) rows.push(word);
      else rows[last] = next;
    }
    rows.slice(0, 4).forEach((row, index) => messageInk.fillText(row + (index === 3 && rows.length > 4 ? '…' : ''), 30, 82 + index * 36, 704));
    messageTexture.needsUpdate = true;
  }

  const players = new Map();
  const ray = new T.Raycaster(), pointer = new T.Vector2();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let allowed = new Set(), frame = 0, stopped = false, topView = false;
  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    camera.aspect = w / h;
    const distance = Math.max(1, 1.43 / camera.aspect);
    if(topView)camera.position.set(0, 28 * distance, .001);
    else camera.position.set(.1, 21 * distance, 17.1 * distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  function dispose(object) {
    object.traverse(part => {
      part.geometry?.dispose();
      for (const surface of [].concat(part.material || [])) {
        surface.map?.dispose();
        surface.dispose();
      }
    });
  }
  function atualizar(state, moves, lens, local) {
    allowed = new Set(moves);
    tiles.forEach(({ base, rune }, index) => {
      base.emissiveIntensity = allowed.has(index) ? .84 : 0;
      rune.visible = lens;
    });
    const present = new Set();
    const counts = new Map();
    state.jog.forEach((player, index) => {
      const id = player.u || index;
      present.add(id);
      const seat = counts.get(player.sala) || 0;
      counts.set(player.sala, seat + 1);
      const [x, z] = cell(posicoes[player.sala]);
      const goal = new T.Vector3(x + (seat % 3 - 1) * .87, .29, z + .44 - Math.floor(seat / 3) * .96);
      let piece = players.get(id);
      if (!piece) {
        const group = new T.Group();
        const figure = avatar(T, player);
        const stand = new T.Mesh(new T.CylinderGeometry(.35, .43, .1, 20), material(player.cor || '#e2b865'));
        const label = rotulo(T, player.nome, player.cor);
        figure.g.scale.setScalar(.52);
        figure.g.position.y = .07;
        label.position.y = 1.48;
        label.scale.set(1.7, .425, 1);
        group.add(stand, figure.g, label);
        group.position.copy(goal);
        scene.add(group);
        let portrait = null;
        if (index !== local) {
          const opponents = state.jog.length - 1;
          const seatIndex = index - (local >= 0 && index > local ? 1 : 0);
          const angle = opponents === 1 ? 0 : (seatIndex / (opponents - 1) - .5) * 1.82;
          portrait = avatar(T, player);
          portrait.g.position.set(Math.sin(angle) * 10.65, -.5, -Math.cos(angle) * 9.35);
          portrait.g.rotation.y = -angle;
          portrait.g.scale.setScalar(1.24);
          scene.add(portrait.g);
        }
        piece = { group, portrait, figure, stand, goal };
        players.set(id, piece);
      }
      piece.goal = goal;
      piece.stand.material.emissive.set(index === state.vez && !state.fim ? '#b17929' : '#000000');
      if (reducedMotion) piece.group.position.copy(goal);
    });
    for (const [id, piece] of players) {
      if (present.has(id)) continue;
      scene.remove(piece.group);
      dispose(piece.group);
      if (piece.portrait) { scene.remove(piece.portrait.g); dispose(piece.portrait.g); }
      players.delete(id);
    }
  }

  function hit(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(targets, false)[0]?.object.userData;
  }
  canvas.addEventListener('pointermove', event => {
    const target = hit(event);
    canvas.style.cursor = target?.oracle || allowed.has(target?.room) || host.dataset.lupa === 'sim' && target?.room != null ? 'pointer' : '';
  });
  canvas.addEventListener('click', event => {
    const target = hit(event);
    if (target?.oracle) olharOraculo();
    else if (target?.room != null) selecionar(target.room);
  });
  function draw(time) {
    if (stopped) return;
    if (!document.hidden && host.offsetWidth) {
      if (!reducedMotion) {
        crystal.position.y = 1.63 + Math.sin(time / 730) * .15;
        crystal.rotation.y = time / 1550;
        for (const { group, goal, figure, portrait } of players.values()) {
          const moving = group.position.distanceToSquared(goal) > .005;
          if(moving)group.rotation.y = Math.atan2(goal.x - group.position.x, goal.z - group.position.z);
          group.position.lerp(goal, .15);
          animar(figure,time/1000,moving?'andar':'parado');
          if(portrait)animar(portrait,time/1000,'parado');
        }
      }
      renderer.render(scene, camera);
    }
    frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
  return {
    atualizar,
    narrar,
    vistaSuperior(value) {
      topView = value;
      message.position.z = topView ? -1.75 : 0;
      resize();
    },
    destruir() {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      dispose(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    }
  };
}
