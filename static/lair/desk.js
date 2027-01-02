const clock = document.querySelector('#clock');
const zone = new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Tokyo', hour:'2-digit', minute:'2-digit' });
function showTime() { clock.textContent = zone.format(new Date()); }
showTime();
setInterval(showTime, 10000);

const skySwitch = document.querySelector('.day-switch');
function showNight(enabled) {
    document.body.classList.toggle('night', enabled);
    skySwitch.setAttribute('aria-pressed', String(enabled));
}
try { showNight(sessionStorage.getItem('lair-night') === 'true'); } catch {}
skySwitch.onclick = () => {
    showNight(!document.body.classList.contains('night'));
    try { sessionStorage.setItem('lair-night', skySwitch.getAttribute('aria-pressed')); } catch {}
};

for (const link of document.querySelectorAll('.links nav a')) {
    if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
}

const toggleLinks = document.querySelector('.toggle-links');
if (toggleLinks) {
    toggleLinks.hidden = false;
    toggleLinks.onclick = () => {
        const open = toggleLinks.getAttribute('aria-expanded') === 'true';
        toggleLinks.setAttribute('aria-expanded', String(!open));
    };
}

const dialog = document.querySelector('#archive');
document.querySelectorAll('[data-archive]').forEach(link => {
    link.onclick = event => {
        event.preventDefault();
        dialog.showModal();
    };
});
dialog.querySelector('button').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };

const slides = Array.from(document.querySelectorAll('.pictures a'));
let slide = 0;
for (const button of document.querySelectorAll('[data-dir]')) {
    button.onclick = () => {
        slides[slide].hidden = true;
        slide = (slide + Number(button.dataset.dir) + slides.length) % slides.length;
        slides[slide].hidden = false;
    };
}

const cat = document.querySelector('.cat');
let sleeping;
cat.onclick = () => {
    clearTimeout(sleeping);
    cat.classList.add('pet');
    sleeping = setTimeout(() => cat.classList.remove('pet'), 1900);
};
