const photoFiles = import.meta.glob('../assets/gallery/*.{webp,jpg,jpeg,png,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const candleDetails = {
    peony: {
    name: 'Peony Collection',
    price: 199,
    alt: 'Christmas candles shaped like trees, snowflakes, Santa and wrapped gifts',
  },
  giftbox: {
    name: 'Gift Box',
    price: 299,
    alt: 'Three round bubble-textured pillar candles in white, beige and brown',
  },
  sunflower: {
    name: 'Sunflower Candle',
    price: 199,
    alt: 'Yellow sunflower-shaped candle with a brown centre',
  },
  lotus: {
    name: 'Lotus Duo',
    price: 179,
    alt: 'Ivory and pink lotus-shaped candles on a white plate',
  },
  panda: {
    name: 'Teddy hug Candles',
    price: 119,
    alt: 'Handfull of teddy candles ',
  },
};

export const galleryPhotos = Object.entries(photoFiles)
  .sort(([first], [second]) => first.localeCompare(second, 'en', { numeric: true }))
  .map(([path, src]) => {
    const filename = path.split('/').pop();
    const slug = filename
      .replace(/\.[^.]+$/, '')
      .replace(/^\d+[\s_-]+/, '')
      .replace(/[\s_]+/g, '-')
      .toLowerCase();
    const details = candleDetails[filename] ?? candleDetails[slug];
    const name =
      details?.name ??
      slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

    return {
      path,
      src,
      name,
      alt: details?.alt ?? name,
      price: details?.price ?? null,
    };
  });
