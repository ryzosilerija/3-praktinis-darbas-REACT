// Sugeneruoja public/users.json: 10 įrašų iš JSONPlaceholder + 90 išgalvotų
import { writeFileSync } from 'node:fs';

const base = [
  { id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz', city: 'Gwenborough' },
  { id: 2, name: 'Ervin Howell', email: 'Shanna@melissa.tv', city: 'Wisokyburgh' },
  { id: 3, name: 'Clementine Bauch', email: 'Nathan@yesenia.net', city: 'McKenziehaven' },
  { id: 4, name: 'Patricia Lebsack', email: 'Julianne.OConner@kory.org', city: 'South Elvis' },
  { id: 5, name: 'Chelsey Dietrich', email: 'Lucio_Hettinger@annie.ca', city: 'Roscoeview' },
  { id: 6, name: 'Mrs. Dennis Schulist', email: 'Karley_Dach@jasper.info', city: 'South Christy' },
  { id: 7, name: 'Kurtis Weissnat', email: 'Telly.Hoeger@billy.biz', city: 'Howemouth' },
  { id: 8, name: 'Nicholas Runolfsdottir V', email: 'Sherwood@rosamond.me', city: 'Aliyaview' },
  { id: 9, name: 'Glenna Reichert', email: 'Chaim_McDermott@dana.io', city: 'Bartholomebury' },
  { id: 10, name: 'Clementina DuBuque', email: 'Rey.Padberg@karina.biz', city: 'Lebsackbury' },
];

const first = ['Jonas','Lukas','Matas','Tomas','Mantas','Rokas','Domantas','Paulius','Karolis','Dovydas',
  'Ieva','Gabija','Austėja','Emilija','Ugnė','Kotryna','Rūta','Greta','Monika','Eglė'];
const last = ['Kazlauskas','Petrauskas','Jankauskas','Stankevičius','Vasiliauskas','Žukauskas','Butkus',
  'Paulauskas','Urbonas','Kavaliauskas','Navickas','Sakalauskas','Rimkus','Balčiūnas','Ramanauskas'];
const femaleLast = (s) => s.replace(/as$/, 'ienė').replace(/us$/, 'ienė').replace(/ys$/, 'ienė');
const cities = ['Vilnius','Kaunas','Klaipėda','Šiauliai','Panevėžys','Alytus','Marijampolė','Utena','Telšiai','Druskininkai'];
const ascii = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const extra = Array.from({ length: 90 }, (_, i) => {
  const f = first[i % first.length];
  const isFemale = first.indexOf(f) >= 10;
  const lRaw = last[(i + Math.floor(i / first.length) * 4) % last.length];
  const l = isFemale ? femaleLast(lRaw) : lRaw;
  const id = 11 + i;
  return {
    id,
    name: `${f} ${l}`,
    email: `${ascii(f)}.${ascii(l)}${id}@example.lt`,
    city: cities[(i * 3) % cities.length],
  };
});

writeFileSync(new URL('../public/users.json', import.meta.url), JSON.stringify([...base, ...extra], null, 2));
console.log('users:', base.length + extra.length);
