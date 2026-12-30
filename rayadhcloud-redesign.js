(() => {
  const explorer = document.querySelector('[data-explorer]');
  if (!explorer) return;
  const entries = [
    ['INFRASTRUCTURE AS A SERVICE','IaaS','Compute, storage and networking aligned to your workload needs, delivered through a defined architecture and operating model.','servers.svg'],
    ['BACKUP AS A SERVICE','BaaS','Protect important data with backup and recovery planned around your business needs.','operations.svg'],
    ['DISASTER RECOVERY AS A SERVICE','DRaaS','Plan for disruption with recovery capabilities designed around the criticality of your workloads.','security.svg'],
    ['SOFTWARE AS A SERVICE','SaaS','Access software capabilities through a cloud service model supported by Rayadah Cloud.','cloud-operations.svg'],
    ['PLATFORM AS A SERVICE','PaaS','Explore managed platform options for enterprise workloads and application delivery.','database-sync.svg'],
    ['STORAGE SERVICES','Storage','Choose from block, object and file storage services for enterprise workloads.','storage.svg']
  ];
  const tabs = [...explorer.querySelectorAll('[role=tab]')];
  const panel = explorer.querySelector('[role=tabpanel]');
  function select(index, focus = false) {
    const [kicker,title,description,icon] = entries[index];
    tabs.forEach((tab,i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.querySelector('[data-number]').textContent = String(index + 1).padStart(2,'0');
    panel.querySelector('[data-kicker]').textContent = kicker;
    panel.querySelector('[data-title]').textContent = title;
    panel.querySelector('[data-description]').textContent = description;
    panel.querySelector('[data-icon]').src = 'assets/icons/' + icon;
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', e => {
      let next = index;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault(); select(next,true);
    });
  });
})();
(() => {
  const showcase = document.querySelector('[data-model-showcase]');
  if (!showcase) return;
  const buttons = [...showcase.querySelectorAll('[data-model]')];
  const visuals = [...showcase.querySelectorAll('.model-showcase-visual')];
  function select(index) {
    buttons.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    select(index);
    visuals[index].scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'});
  }));
  let frame = 0;
  function updateFromScroll() {
    frame = 0;
    const center = window.innerHeight * 0.5;
    const index = visuals.reduce((best, visual, i) => {
      const rect = visual.getBoundingClientRect();
      const distance = Math.abs((rect.top + rect.bottom) / 2 - center);
      return distance < best.distance ? { index: i, distance } : best;
    }, { index: 0, distance: Infinity }).index;
    select(index);
  }
  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateFromScroll);
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  scheduleUpdate();
})();
(() => {
  const stage = document.querySelector('.capability-motion-stage');
  const grid = stage?.querySelector('.capability-motion-grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.cap-motion-card')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function update() {
    frame = 0;
    if (innerWidth <= 850 || reduced.matches) {
      grid.style.transform = '';
      stage.style.height = '';
      cards.forEach(card => { card.style.transform = ''; card.style.opacity = ''; });
      return;
    }
    const maxTravel = Math.max(0, grid.scrollWidth - stage.clientWidth);
    const entrance = stage.clientWidth;
    const stickyHeight = innerHeight * .8;
    const stickyTop = innerHeight * .1;
    stage.style.height = `${entrance + maxTravel + stickyHeight}px`;
    const rect = stage.getBoundingClientRect();
    const distance = Math.max(1, rect.height - stickyHeight);
    const earlyStart = innerHeight * .65;
    const progress = Math.max(0, Math.min(1, (stickyTop + earlyStart - rect.top) / (distance + earlyStart)));
    grid.style.transform = `translate3d(${entrance - (entrance + maxTravel) * progress}px,0,0)`;
    cards.forEach(card => { card.style.transform = ''; card.style.opacity = '1'; });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  reduced.addEventListener?.('change', schedule);
  schedule();
})();
(() => {
  const stage = document.querySelector('.journey-orbit-stage');
  if (!stage) return;
  const steps = [...stage.querySelectorAll('.journey-orbit-steps li')];
  const numbers = [...stage.querySelectorAll('.orbit-number')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function update() {
    frame = 0;
    if (innerWidth <= 850 || reduced.matches) {
      steps.forEach(item => { item.classList.remove('is-active'); item.style.removeProperty('--step-reveal'); });
      numbers.forEach(item => item.classList.remove('is-active'));
      return;
    }
    const rect = stage.getBoundingClientRect();
    const distance = Math.max(1, rect.height - innerHeight);
    const progress = Math.max(0, Math.min(1, -rect.top / distance));
    steps.forEach((item,i) => {
      const reveal = Math.max(0, Math.min(1, (progress - i * .23) / .16));
      item.style.setProperty('--step-reveal', String(reveal));
    });
    numbers.forEach((item,i) => item.classList.toggle('is-active', progress > i * .23));
    stage.style.setProperty('--journey-progress', String(progress));
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  reduced.addEventListener?.('change', schedule);
  schedule();
})();

/* Reveal editorial section headings as they enter the viewport. */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const headings = document.querySelectorAll('.rayadh-redesign main .rayadah-section-intro, .rayadh-redesign main .journey-orbit-heading');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('rayadh-editorial-enter');
      observer.unobserve(entry.target);
    });
  }, { threshold: .12 });
  headings.forEach(heading => observer.observe(heading));
})();


(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('rayadh-approach-reveal');
    observer.unobserve(entry.target);
  }), { threshold:.15 });
  document.querySelectorAll('.rayadh-approach-card').forEach(card => observer.observe(card));
})();

(() => {
  const video = document.querySelector('#capabilities .cap-hover-video');
  const card = video?.closest('.cap-motion-card');
  if (!card) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const play = () => { if (!reduced.matches) video.play().then(() => card.classList.add('is-video-playing')).catch(() => {}); };
  const stop = () => { video.pause(); card.classList.remove('is-video-playing'); };
  card.addEventListener('mouseenter', play);
  card.addEventListener('mouseleave', stop);
  card.addEventListener('focusin', play);
  card.addEventListener('focusout', stop);
})();

// Keep the full journey visible before the following section scrolls over it.
(() => {
  const journey = document.querySelector('#journey');
  if (!journey) return;
  const update = () => journey.style.setProperty('--journey-sticky-top', `${Math.min(0, window.innerHeight - journey.offsetHeight)}px`);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(journey);
  window.addEventListener('resize', update);
  update();
})();

(() => {
  const steps = document.querySelector('#journey .journey-video-steps');
  if (!steps || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  [...steps.children].forEach((step, index) => step.style.setProperty('--journey-step-index', index));
  steps.classList.add('is-ready');
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      steps.classList.add('is-visible');
      observer.disconnect();
    }
  }, { threshold: .2 });
  observer.observe(steps);
})();

// Style calculator choices while keeping the native select as the source of truth.
(() => {
  document.querySelectorAll('#calculator select[data-price-field]').forEach((select, number) => {
    const wrap = document.createElement('span');
    wrap.className = 'calculator-select';
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'calculator-select-trigger';
    trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const list = document.createElement('span');
    list.className = 'calculator-select-list';
    list.id = `calculator-options-${number}`;
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', select.getAttribute('aria-label'));
    list.hidden = true;
    trigger.setAttribute('aria-controls', list.id);
    const refresh = () => {
      trigger.textContent = select.options[select.selectedIndex]?.textContent || '';
      [...list.children].forEach((item, index) => item.setAttribute('aria-selected', String(index === select.selectedIndex)));
    };
    const close = () => { list.hidden = true; trigger.setAttribute('aria-expanded', 'false'); };
    [...select.options].forEach((option, index) => {
      const item = document.createElement('button');
      item.type = 'button'; item.setAttribute('role', 'option'); item.textContent = option.textContent;
      item.addEventListener('click', event => { event.preventDefault(); select.selectedIndex = index; select.dispatchEvent(new Event('change', { bubbles:true })); refresh(); close(); trigger.focus(); });
      item.addEventListener('keydown', event => {
        if (event.key === 'Escape') { event.preventDefault(); close(); trigger.focus(); }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); list.children[(index + (event.key === 'ArrowDown' ? 1 : -1) + list.children.length) % list.children.length].focus(); }
      });
      list.appendChild(item);
    });
    trigger.addEventListener('click', event => { event.preventDefault(); const open = list.hidden; document.querySelectorAll('.calculator-select-list').forEach(other => { other.hidden = true; other.previousElementSibling?.setAttribute('aria-expanded', 'false'); }); list.hidden = !open; trigger.setAttribute('aria-expanded', String(open)); });
    trigger.addEventListener('keydown', event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); list.hidden = false; trigger.setAttribute('aria-expanded', 'true'); list.children[select.selectedIndex].focus(); } else if (event.key === 'Escape') close(); });
    document.addEventListener('click', event => { if (!wrap.contains(event.target)) close(); });
    select.addEventListener('change', refresh);
    select.tabIndex = -1; select.setAttribute('aria-hidden', 'true');
    wrap.append(trigger, list); refresh();
  });
})();

// Pin the journey card panel while scroll position progressively lights each divider.
(() => {
  const journey = document.querySelector('#journey');
  const steps = journey?.querySelector('.journey-video-steps');
  const panel = journey?.querySelector('.journey-video-panel');
  const track = journey?.querySelector('.journey-scroll-track');
  const scene = journey?.querySelector('.journey-scroll-scene');
  if (!journey || !steps || !panel || !track || !scene) return;
  const lines = [...steps.children];
  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = track.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(scene).top) || 0;
    const travel = Math.max(1, track.offsetHeight - scene.offsetHeight);
    const progress = window.innerWidth <= 850 ? 1 : Math.max(0, Math.min(1, (top - rect.top) / travel));
    lines.forEach((line, index) => {
      const local = Math.max(0, Math.min(1, (progress - index * .16) / .28));
      line.style.setProperty('--journey-line-progress', local.toFixed(3));
    });
  };
  const requestUpdate = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };
  window.addEventListener('scroll', requestUpdate, { passive:true });
  window.addEventListener('resize', requestUpdate);
  requestUpdate();
})();


(() => {
  const model = document.querySelector('#story .model-rows');
  if (!model) return;
  const rows = [...model.querySelectorAll('.model-row')];
  const image = model.querySelector('.model-rows-image img');
  const select = row => {
    rows.forEach(item => { const active = item === row; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
    image.src = row.dataset.modelImage;
  };
  const clear = () => { rows.forEach(row => { row.classList.remove('is-active'); row.setAttribute('aria-pressed', 'false'); }); model.classList.remove('has-active'); };
  rows.forEach(row => { row.addEventListener('mouseenter', () => { select(row); model.classList.add('has-active'); }); row.addEventListener('focus', () => { select(row); model.classList.add('has-active'); }); row.addEventListener('click', () => { select(row); model.classList.add('has-active'); }); });
  model.addEventListener('mouseleave', () => { if (!model.contains(document.activeElement)) clear(); });
  model.addEventListener('focusout', event => { if (!model.contains(event.relatedTarget) && !model.matches(':hover')) clear(); });
})();

(() => {
  const model = document.querySelector('#story .model-rows');
  const image = model?.querySelector('.model-rows-image');
  if (!model || !image || !matchMedia('(hover:hover) and (min-width:851px) and (prefers-reduced-motion:no-preference)').matches) return;
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0, frame = 0, initialized = false;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  function animate() {
    currentX += (targetX - currentX) * .14;
    currentY += (targetY - currentY) * .14;
    model.style.setProperty('--model-image-x', `${currentX}px`);
    model.style.setProperty('--model-image-y', `${currentY}px`);
    if (Math.abs(targetX - currentX) > .2 || Math.abs(targetY - currentY) > .2) frame = requestAnimationFrame(animate);
    else frame = 0;
  }
  model.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const box = model.getBoundingClientRect();
    const halfWidth = image.offsetWidth / 2;
    const halfHeight = image.offsetHeight / 2;
    targetX = clamp(event.clientX - box.left, halfWidth, Math.max(halfWidth, box.width - halfWidth));
    targetY = clamp(event.clientY - box.top, halfHeight, Math.max(halfHeight, box.height - halfHeight));
    if (!initialized) { currentX = targetX; currentY = targetY; initialized = true; }
    if (!frame) frame = requestAnimationFrame(animate);
  });
  model.addEventListener('pointerleave', () => { initialized = false; model.style.removeProperty('--model-image-x'); model.style.removeProperty('--model-image-y'); if (frame) cancelAnimationFrame(frame); frame = 0; });
})();


(() => {
  const stage = document.querySelector('.model-scroll-stage');
  const section = stage?.querySelector('#story');
  const cards = [...(section?.querySelectorAll('.model-feature-card') || [])];
  if (!stage || !section || !cards.length) return;
  const motion = matchMedia('(min-width:1001px) and (prefers-reduced-motion:no-preference)');
  const sources = ['6466141', '37605911', '6424590'];
  const layers = sources.map((id, index) => {
    const layer = document.createElement('div');
    layer.className = 'model-background-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.backgroundImage = `linear-gradient(90deg,rgba(2,13,27,.94),rgba(3,19,35,.78) 55%,rgba(3,15,29,.68)),url("https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1920")`;
    section.prepend(layer);
    return layer;
  });
  let frame = 0;
  const update = () => {
    frame = 0;
    if (!motion.matches) { cards.forEach(card => card.classList.remove('is-current')); return; }
    const rect = stage.getBoundingClientRect();
    const start = 30;
    const travel = Math.max(1, stage.offsetHeight - section.offsetHeight - start);
    const progress = Math.max(0, Math.min(1, (start - rect.top) / travel));
    const active = Math.min(cards.length - 1, Math.floor(progress * cards.length));
    cards.forEach((card, index) => card.classList.toggle('is-current', index === active));
    stage.dataset.activeCard = String(active);
    layers.forEach((layer, index) => layer.classList.toggle('is-visible', index === active));
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  motion.addEventListener?.('change', schedule);
  schedule();
})();
