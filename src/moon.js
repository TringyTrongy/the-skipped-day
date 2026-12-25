/** Where the Sun and the Moon are, and what that makes the date. Times are days since 1970 (UT). Angles in degrees. */
const D = Math.PI / 180, sin = (a) => Math.sin(a * D), cos = (a) => Math.cos(a * D), turn = (a) => ((a % 360) + 360) % 360, near = (a) => turn(a + 180) - 180;
export const DAY = 86400000, LATE = 69 / 86400; // clocks run 69 seconds behind the sky's own time
const century = (t) => (t + LATE + 2440587.5 - 2451545) / 36525;
/** Apparent longitude of the Sun. After Meeus, Astronomical Algorithms, chapter 25. */
export function sun(t) { const T = century(t), L = 280.46646 + 36000.76983 * T, M = 357.52911 + 35999.05029 * T; return turn(L + (1.914602 - 0.004817 * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M) - 0.00569); }
// the 32 largest terms of chapter 47: how far off the even motion the Moon is, by D, M, M', F
const TERMS = [[0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720], [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888], [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036], [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689], [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390], [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236]];
/** Longitude of the Moon. */
export function moon(t) { const T = century(t), E = 1 - 0.002516 * T, L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T, d = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T, m = 357.5291092 + 35999.0502909 * T, a = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T, f = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T; let s = 0; for (const [i, j, k, l, c] of TERMS) s += c * (j ? E ** Math.abs(j) : 1) * sin(i * d + j * m + k * a + l * f); return turn(L + s / 1e6 + 0.003958 * sin(119.75 + 131.849 * T) + 0.001962 * sin(L - f)); }
/** How far the Moon has pulled ahead of the Sun, 0 to 360. New moon is 0, full moon is 180. */
export const ahead = (t) => turn(moon(t) - sun(t));
/** The moment near `t` when the Moon is `angle` ahead. */
export function when(angle, t) { for (let i = 0; i < 30; i++) { const e = near(angle - ahead(t)); t += e / 12.19; if (Math.abs(e) < 1e-7) break; } return t; }
/** A tithi is 12 of those degrees. Numbered 0 to 29 from the new moon. */
export const NAMES = ['Pratipada', 'Dvitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dvadashi', 'Trayodashi', 'Chaturdashi'];
export const name = (n) => (n === 14 ? 'Purnima' : n === 29 ? 'Amavasya' : NAMES[n % 15]), half = (n) => (n < 15 ? 'Shukla' : 'Krishna');
const NAGARI = ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी'];
export const nagari = (n) => (n === 14 ? 'पूर्णिमा' : n === 29 ? 'अमावस्या' : NAGARI[n % 15]);
export const tithi = (t) => Math.floor(ahead(t) / 12) % 30;
/** Every tithi that touches the time from a to b, with its true start and end. */
export function tithis(a, b) { const out = []; let n = tithi(a), start = when(n * 12, a); if (start > a) { n = (n + 29) % 30; start = when(n * 12, a - 0.98); } while (start < b) { const end = when((n + 1) * 12, start + 0.98); out.push({ n, start, end }); start = end; n = (n + 1) % 30; } return out; }
/** Sunrise on a day (days since 1970, local date) at a place, as the top edge of the Sun appears. With `side` 1, sunset. */
export function sunrise(day, { lat, lon }, side = -1) {
  let t = day + 0.5 + side * 0.25 - lon / 360; for (let i = 0; i < 4; i++) { const L = sun(t), T = century(t), e = 23.4393 - 0.013 * T, dec = Math.asin(sin(e) * sin(L)) / D, ra = turn(Math.atan2(cos(e) * sin(L), cos(L)) / D), c = (sin(-0.833) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec)), H = side * Math.acos(Math.max(-1, Math.min(1, c))) / D, star = turn(280.46061837 + 360.98564736629 * (t + 2440587.5 - 2451545) + lon); t += near(H + ra - star) / 360.9856; } return t;
}
export const PLACES = { Bengaluru: { lat: 12.97, lon: 77.59 }, Mumbai: { lat: 19.08, lon: 72.88 }, Delhi: { lat: 28.61, lon: 77.21 }, Kolkata: { lat: 22.57, lon: 88.36 }, Chennai: { lat: 13.08, lon: 80.27 }, Guwahati: { lat: 26.14, lon: 91.74 } };
export const ZONE = 5.5 / 24;
/** Each date from `from`, for `count` days: when the Sun rose, and the tithi it found. `again` is a name used twice, `lost` are the tithis nobody's sunrise saw. */
export function dates(from, count, place) { const out = []; let last = tithi(sunrise(from - 1, place)); for (let i = 0; i < count; i++) { const rise = sunrise(from + i, place), n = tithi(rise), step = (n - last + 30) % 30; out.push({ day: from + i, rise, n, again: step === 0, lost: step === 2 ? (n + 29) % 30 : null }); last = n; } return out; }
