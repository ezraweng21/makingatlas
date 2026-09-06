// Source links and attribution travel with every displayed asset. Files are unaltered previews.
export const visualAssets = {
  jollof: {
    src: '/teaching/jollof.jpg',
    alt: 'Close view of orange-brown jollof rice in a large serving vessel.',
    credit: 'DromoTetteh / Wikimedia Commons / CC BY-SA 4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Jollof_%28Jollof-_Rice%29.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  okonomiyaki: {
    src: '/teaching/okonomiyaki.jpg',
    alt: 'Okonomiyaki on a hot plate with noodles visible at its edges and pale sauce drizzled over green-speckled topping.',
    credit: 'Ocdp / Wikimedia Commons / CC0 1.0',
    source: 'https://commons.wikimedia.org/wiki/File:Okonomiyaki_008.jpg',
    license: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  injera: {
    src: '/teaching/injera.jpg',
    alt: 'A cook pours injera batter in a spiral onto a broad round griddle above a fire in Ankober, Ethiopia.',
    credit: 'Jean Rebiffé / Wikimedia Commons / CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Cooking_injera.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'dof-comparison': {
    src: '/teaching/dof-comparison.png',
    alt: 'Two photographs of receding stacks of alphabet blocks: the left keeps more stacks sharp, while the right blurs the distant stacks.',
    credit:
      'MikeRun, using photographs by Alex1ruff / Wikimedia Commons / CC BY-SA 4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Depth-of-field-comparison-side-by-side-small.png',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'dof-sensors': {
    src: '/teaching/dof-sensors.jpg',
    alt: 'Two photographs of a small silver figure on a green cutting mat, with a red-and-black object blurred behind it.',
    credit: 'Javier Perez Montes / Wikimedia Commons / CC BY-SA 4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Shallow_depth_of_field_-_wide_open_-_sensor_format_comparison.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'hands-study': {
    src: '/teaching/hands-study.jpg',
    alt: 'Leonardo hand study on warm paper with overlapping exploratory outlines and fine hatching that models the fingers and wrists.',
    credit:
      "Leonardo da Vinci, A study of a woman's hands, c.1490, Royal Collection RCIN 912558 / Wikimedia Commons / Public domain",
    source:
      'https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_-_RCIN_912558%2C_A_study_of_a_woman%27s_hands_c.1490.jpg',
    license: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
  'dof-checkers': {
    src: '/teaching/dof-checkers.jpg',
    alt: 'A book photographed at an angle with alternating checkerboard patches showing different amounts of blur toward the top of the page.',
    credit: 'Chad Miller / Wikimedia Commons / CC BY-SA 2.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Depth_of_field_comparison%2C_detail_-_Flickr_-_chadmiller.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/2.0/',
  },
  'onions-pale': {
    src: '/teaching/onions-pale.jpg',
    alt: 'Pale chopped onions steam in a black pan beside a wooden spoon, with pieces of visibly different sizes.',
    credit: 'Dnor / Wikimedia Commons / Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Frying_onion.JPG',
    license: 'https://commons.wikimedia.org/wiki/File:Frying_onion.JPG',
  },
  'onions-sweating': {
    src: '/teaching/onions-sweating.jpg',
    alt: 'Close-up of glossy diced onions with translucent edges and little visible browning in a dark pan.',
    credit: 'baka_san / Wikimedia Commons / CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Sweating_onions.jpg',
    license: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'onions-browned': {
    src: '/teaching/onions-browned.jpg',
    alt: 'A small pile of dark golden-brown fried onion strips drains on white paper towel.',
    credit: 'arifm / Wikimedia Commons / CC BY 2.5',
    source: 'https://commons.wikimedia.org/wiki/File:Fried_Onions.jpg',
    license: 'https://creativecommons.org/licenses/by/2.5/',
  },
} as const;
export type VisualAssetId = keyof typeof visualAssets;
