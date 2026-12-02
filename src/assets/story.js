/* Mega-Tech: „5 filarów konstrukcji”, sekcja przypięta i sterowana przewijaniem (GSAP + ScrollTrigger).
   To jedyny świadomie zaprojektowany moment ruchu na stronie. Ładuje go main.js, i to wyłącznie na komputerach
   z dozwolonym ruchem: telefon dostaje zwykłą karuzelę, a przy prefers-reduced-motion lub bez JS wszystkie kroki
   leżą jeden pod drugim. GSAP: licencja „Standard no charge”, patrz assets/licenses/GSAP-LICENSE.txt. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const section = document.querySelector('[data-story]');
if (section) {
  const steps = gsap.utils.toArray('.step', section);
  const dots = gsap.utils.toArray('.story__dots li', section);
  const N = steps.length;
  const mm = gsap.matchMedia();

  mm.add('(min-width: 960px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
    section.classList.add('is-pinned');
    // w trybie przypiętym opis każdego kroku jest widoczny od razu (jeden krok na ekranie, mało tekstu)
    const details = gsap.utils.toArray('.readmore', section);
    details.forEach((d) => { d.open = true; });
    // w trybie przypiętym tor nie przewija się, więc nie ma sensu zatrzymywać na nim fokusu klawiatury
    const track = section.querySelector('.shelf__track');
    const tabindex = track && track.getAttribute('tabindex');
    if (track) track.removeAttribute('tabindex');

    let active = -1;
    const setActive = (i) => {
      if (i === active) return;
      active = i;
      section.dataset.active = String(i);
      dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    };
    setActive(0);

    // kroki zostają w drzewie dostępności (tylko przezroczystość), więc czytnik ekranu dostaje wszystkie pięć
    gsap.set(steps, { opacity: 0, yPercent: 4 });
    gsap.set(steps[0], { opacity: 1, yPercent: 0 });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => '+=' + Math.round(window.innerHeight * 0.75 * N),
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => setActive(Math.min(N - 1, Math.floor(self.progress * N))),
      },
    });
    steps.forEach((step, i) => {
      const shot = step.querySelector('.step__shot > *');
      if (i > 0) {
        tl.to(steps[i - 1], { opacity: 0, yPercent: -4, duration: 0.24, ease: 'power1.in' }, i - 0.12);
        tl.fromTo(step, { opacity: 0, yPercent: 4 }, { opacity: 1, yPercent: 0, duration: 0.3, ease: 'power1.out' }, i + 0.04);
      }
      // zdjęcie powoli „wjeżdża” przez cały czas trwania kroku (długość osi = N)
      if (shot) tl.fromTo(shot, { scale: 1.07 }, { scale: 1, duration: 1 }, i);
    });

    return () => {
      section.classList.remove('is-pinned');
      delete section.dataset.active;
      details.forEach((d) => { d.open = false; });
      if (track && tabindex !== null) track.setAttribute('tabindex', tabindex);
      dots.forEach((d) => d.classList.remove('is-active'));
    };
  });

  // Przypięcie dodaje do dokumentu kilka ekranów wysokości, a każde odświeżenie ScrollTrigger przywraca pozycję przewijania,
  // co potrafi anulować natywne przejście do kotwicy (/#dane) przy wczytaniu strony. Po ustabilizowaniu układu
  // powtarzamy je sami, ale tylko wtedy, gdy użytkownik jeszcze niczego nie przewijał.
  let userMoved = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((ev) => addEventListener(ev, () => { userMoved = true; }, { passive: true, once: true }));
  const hash = location.hash.length > 1 ? location.hash.slice(1) : '';
  const jumpToHash = () => {
    if (!hash || userMoved) return;
    let id = hash;
    try { id = decodeURIComponent(hash); } catch (e) { /* zostaje surowy identyfikator */ }
    const target = document.getElementById(id);
    if (!target) return;
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto'; // bez animacji, żeby nie było „lotu” przez przypiętą sekcję
    target.scrollIntoView();
    root.style.scrollBehavior = prev;
  };
  const settle = () => { ScrollTrigger.refresh(); jumpToHash(); };
  // po załadowaniu fontów i obrazów układ się przesuwa: przelicz pozycje wyzwalaczy
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle); else addEventListener('load', settle, { once: true });
  addEventListener('load', () => { ScrollTrigger.refresh(); }, { once: true });
}
