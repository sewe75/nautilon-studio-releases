// The display on the home page: a real clock, example readings, and the theme of the section being read.
const screen = document.querySelector('.screen');
if (screen) {
	const themes = {
		grid: ['#4fd8ff', '#0b7ac0'], coast: ['#7fe0d2', '#f0805a'], vault: ['#e8b06a', '#c8561c'],
		embers: ['#ff9a3d', '#c0391c'], aurora: ['#ffc9a3', '#a0506e'], manga: ['#ff5a5f', '#f3efe6']
	};
	const buttons = [...document.querySelectorAll('.swatches button')];
	const show = (id) => {
		const [accent, glow] = themes[id];
		screen.style.setProperty('--accent', accent);
		screen.style.setProperty('--glow', glow);
		for (const img of screen.querySelectorAll('img')) img.classList.toggle('on', img.dataset.theme === id);
		for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.theme === id));
	};
	for (const b of buttons) b.addEventListener('click', () => show(b.dataset.theme));
	const watch = new IntersectionObserver((entries) => {
		for (const e of entries) if (e.isIntersecting) show(e.target.dataset.theme);
	}, { rootMargin: '-50% 0px -50% 0px' });
	for (const s of document.querySelectorAll('section[data-theme]')) watch.observe(s);

	const values = { cpu: 18, gpu: 46, temp: 58, ram: 41 };
	const range = { cpu: [6, 55], gpu: [25, 92], temp: [49, 71], ram: [36, 52] };
	const tick = () => {
		const now = new Date();
		screen.querySelector('.clock').textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
		for (const [id, [min, max]] of Object.entries(range)) {
			values[id] = Math.min(max, Math.max(min, values[id] + (Math.random() - 0.5) * (id === 'cpu' || id === 'gpu' ? 14 : 2)));
			screen.querySelector(`[data-value=${id}]`).textContent = Math.round(values[id]);
			const bar = screen.querySelector(`[data-bar=${id}]`);
			if (bar) bar.style.transform = `scaleX(${values[id] / 100})`;
		}
	};
	tick();
	setInterval(tick, 1500);
}

// The guided setup: one step at a time, fitting the chosen display. Without scripts all steps are listed.
const guide = document.querySelector('.guide');
if (guide) {
	const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
	const steps = [...guide.querySelectorAll('.step')];
	const marks = [...guide.querySelectorAll('.steps button')];
	const [back, next] = guide.querySelectorAll('.pager button');
	let at = Math.min(steps.length - 1, Number(store.get('setup-step')) || 0);
	const show = (to, focus) => {
		at = to;
		store.set('setup-step', String(at));
		steps.forEach((s, i) => (s.hidden = i !== at));
		marks.forEach((m, i) => {
			m.classList.toggle('done', i < at);
			if (i === at) m.setAttribute('aria-current', 'step');
			else m.removeAttribute('aria-current');
		});
		back.hidden = at === 0;
		next.hidden = at === steps.length - 1;
		if (focus) {
			guide.scrollIntoView();
			steps[at].querySelector('h2').focus({ preventScroll: true });
		}
	};
	const choose = (display) => {
		store.set('setup-display', display);
		for (const part of guide.querySelectorAll('[data-for]')) part.hidden = !part.dataset.for.split(' ').includes(display);
	};
	const radios = [...document.querySelectorAll('.choice input')];
	const saved = radios.find((r) => r.value === store.get('setup-display')) ?? radios[0];
	saved.checked = true;
	choose(saved.value);
	for (const r of radios) r.addEventListener('change', () => choose(r.value));
	marks.forEach((m, i) => m.addEventListener('click', () => show(i, true)));
	back.addEventListener('click', () => show(at - 1, true));
	next.addEventListener('click', () => show(at + 1, true));
	guide.classList.add('js');
	show(at, false);
}

// The themes page: category and search. Without scripts all themes are listed.
const find = document.querySelector('.find');
if (find) {
	const input = find.querySelector('input');
	const buttons = [...find.querySelectorAll('button')];
	const sections = [...document.querySelectorAll('.themes[data-category]')];
	let category = '';
	const show = () => {
		const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
		let any = false;
		for (const s of sections) {
			let found = false;
			for (const li of s.querySelectorAll('li')) {
				const text = `${s.querySelector('h2').textContent} ${li.textContent}`.toLowerCase();
				li.hidden = !words.every((w) => text.includes(w));
				found ||= !li.hidden;
			}
			s.hidden = !found || (category !== '' && s.dataset.category !== category);
			any ||= !s.hidden;
		}
		document.querySelector('.none').hidden = any;
	};
	input.addEventListener('input', show);
	for (const b of buttons) {
		b.addEventListener('click', () => {
			category = b.dataset.category;
			for (const x of buttons) x.setAttribute('aria-pressed', String(x === b));
			show();
		});
	}
	find.hidden = false;
	show();
}
