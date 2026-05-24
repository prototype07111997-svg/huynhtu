const RULES = {

  lower: (p) => p.toLowerCase(),

  upper: (p) => p.toUpperCase(),

  capitalize: (p) =>
    p.charAt(0).toUpperCase() + p.slice(1),

  suffix123: (p) => p + '123',

  suffix2024: (p) => p + '2024',

  suffixVip: (p) => p + 'vip',

  suffixAt: (p) => p + '@',

  reverse: (p) =>
    p.split('').reverse().join(''),

  duplicate: (p) =>
    p + p,

  leet: (p) =>
    p
      .replace(/a/gi, '@')
      .replace(/o/gi, '0')
      .replace(/e/gi, '3')
      .replace(/i/gi, '1')
};