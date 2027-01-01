const files = import.meta.glob('../../../assets/brands/*.webp', {
  eager: true,
  import: 'default',
  query: '?no-inline',
})

const brand = (name, file, width, height) => ({
  name,
  src: files[`../../../assets/brands/${file}.webp`],
  width,
  height,
})

export const rows = [
  [
    brand('Blissy', 'blissy', 107, 40),
    brand('Groomhere', 'groomhere', 80, 54),
    brand('MindHoney', 'mindhoney', 150, 29),
    brand('The Ultimate Snooze', 'the-ultimate-snooze', 110, 39),
    brand('Omni', 'omni', 118, 36),
    brand('Auri', 'auri', 107, 40),
    brand('Malibu', 'malibu', 117, 37),
  ],
  [
    brand('777 Supplements', '777-supplements', 93, 46),
    brand('NF Supplements', 'nf-supplements', 125, 34),
    brand('Pacha', 'pacha', 79, 54),
    brand('Painting to Gogh', 'painting-to-gogh', 112, 38),
    brand('Mr Mister', 'mr-mister', 71, 60),
    brand('Icemob', 'icemob', 168, 19),
    brand('Cased', 'cased', 138, 31),
  ],
  [
    brand('Energy Bytes', 'energy-bytes', 168, 12),
    brand('Fleava', 'fleava', 147, 29),
    brand('Supervibe', 'supervibe', 167, 26),
    brand('Mad Tasty', 'mad-tasty', 144, 30),
    brand('Mensana', 'mensana', 168, 18),
    brand('Range & Roots', 'range-and-roots', 114, 38),
    brand('Pioneer', 'pioneer', 105, 41),
  ],
  [
    brand('Gro-Rite', 'gro-rite', 94, 46),
    brand('Prox', 'prox', 87, 50),
    brand('Veroshave', 'veroshave', 149, 29),
    brand('Turmericpod', 'turmericpod', 143, 30),
    brand('Vici', 'vici', 88, 49),
    brand('Vital Botanics', 'vital-botanics', 168, 23),
    brand('Maxtorcpro', 'maxtorcpro', 164, 26),
  ],
  [
    brand('Perfect Ted', 'perfect-ted', 90, 48),
    brand('Resilia', 'resilia', 140, 31),
    brand('Larineco', 'larineco', 146, 30),
    brand('Duty to Act Coffee', 'duty-to-act-coffee', 98, 44),
    brand('Regatta', 'regatta', 150, 29),
    brand('Dashnox', 'dashnox', 168, 23),
    brand('Lumera', 'lumera', 168, 20),
  ],
  [
    brand('Otherway', 'otherway', 128, 34),
    brand('Betterbrand', 'betterbrand', 168, 21),
    brand('Raena', 'raena', 95, 45),
    brand('Vori', 'vori', 107, 40),
    brand('Amatemas', 'amatemas', 101, 43),
    brand('PurityWell', 'puritywell', 145, 30),
    brand('Amira', 'amira', 133, 32),
    brand('Movezen', 'movezen', 101, 42),
  ],
]
