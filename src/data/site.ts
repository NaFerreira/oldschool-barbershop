export const whatsappNumber = '5517981212180';
export const whatsappDisplay = '(17) 98121-2180';
export const whatsappMessage = 'Olá Daniel! Gostaria de agendar um horário.';
export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
export const whatsappDrinksUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá Daniel! Queria saber mais sobre os drinks da casa.')}`;
export const whatsappPoolUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá Daniel! Queria saber sobre o bilhar e o fliperama.')}`;

export const instagramHandle = '@danielfreitasbarber13';
export const instagramUrl = 'https://www.instagram.com/danielfreitasbarber13/';

export const address = {
  street: 'Av 13, nº 626',
  between: 'Entre as ruas 18 e 16',
  city: 'Barretos — SP',
  zip: '14780-270',
};

export const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Av 13, 626, entre ruas 18 e 16, Barretos, SP, 14780-270');

export const drinks = [
  {
    name: 'Black Cherry Coffee',
    tagline: 'Cereja, café e whisky. Uma combinação que marca.',
    ingredients: [
      'Whisky Jim Beam Black Cherry',
      'Café espresso',
      'Xarope de baunilha',
      'Gelo',
      'Cereja',
    ],
    price: 'R$ 35',
  },
  {
    name: 'Old School Café',
    tagline: 'Sabor forte, como um bom corte.',
    ingredients: [
      'Rum envelhecido',
      'Licor de doce de leite',
      'Café espresso',
      'Especiarias',
      'Gelo',
    ],
    price: 'R$ 32',
  },
  {
    name: 'Jim Beam Black Cherry',
    tagline: 'Simples, autêntico, inconfundível.',
    ingredients: ['Jim Beam Black Cherry', 'Gelo grande', 'Cereja'],
    price: 'R$ 25',
  },
];

export const beerGroups = [
  {
    name: 'Lager',
    items: [
      { name: 'Heineken', price: 'R$ 10' },
      { name: 'Sol', price: 'R$ 10' },
      { name: 'Budweiser', price: 'R$ 8' },
      { name: 'Spaten', price: 'R$ 10' },
    ],
  },
  {
    name: 'Long neck',
    items: [
      { name: 'Stella Artois', price: 'R$ 12' },
      { name: 'Budweiser', price: 'R$ 8' },
    ],
  },
];

export const houseBeer = {
  name: 'Artesanais selecionadas',
  price: 'R$ 12',
  note: 'Consultar opções disponíveis na geladeira',
};
