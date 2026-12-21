import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// मोबाइल ब्राउज़र के पता-पट्टी (address bar) बदलने पर व्यर्थ refresh रोकें
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
