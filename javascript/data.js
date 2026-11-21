// Demo catalog backed by the photos in resources/Images.
// Each file is written as [ 'file name.jpg', price ] so every item has its own price.
const imageCatalog = [
  { category: 'hoodies',
    folder: 'Hoodies',
    size: 'M',
    files: [
      ['Brooklyn varsity.jpg', 2800],
      ['Core wine.jpg', 2200],
      ['Triple eight hoodie.jpg', 2200],
      ['SpiderMan hoodie.jpg', 2400],
      ['Plain Black hoodie.jpg', 1700],
      ['Cherry hoodie.jpg', 2500],
      ['Plain Brown hoodie.jpg', 1600],
      ['Split vision.jpg', 3000]
    ] },

  { category: 'pants',
    folder: 'Pants',
    size: 'M',
    files: [
      ['Caty Washed wide-Leg Jeans.jpg', 1800],
      ['Faded black wide-leg.jpg', 2400],
      ['M3 JEANS.jpg', 2200],
      ['Retro Low Waist Cargo Pants.jpg', 2500],
      ['black_cargo.jpg', 1500],
      ['black_pants.jpg', 1600],
      ['blue_jeans.jpg', 1430],
      ['jeans.jpg', 1900],
      ['jeans_black.jpg', 2100],
      ['lightwash_jeans.jpg', 2200],
      ['oversized_blackjeans.jpg', 2350],
      ['R1 sweatpant.jpg', 1900],
      ['wideleg-jeans.jpg', 2450]
    ] },

  { category: 'socks',
    folder: 'Socks',
    size: 'One size',
    files: [
      ['Batman cozy socks.jpg', 500],
      ['Joker socks.jpg', 300],
      ['Watermelon sock.jpg', 200],
      ['Chicken socks.jpg', 450],
      ['Dino socks.jpg', 220],
      ['Spongebob socks.jpg', 500]
    ] },

  { category: 't-shirts',
    folder: 'T-shirts',
    size: 'M',
    files: [
      ['Bloom .jpg', 900],
      ['Fragment 97 collage tee.jpg', 1200],
      ['GREAT TI.DI.jpg', 1000],
      ['Nirvana angel tee.jpg', 1500],
      ['Purple star tee.jpg', 950],
      ['Strawberry tee.jpg', 1350],
      ['Street Star Patch Tee.jpg', 1100],
      ['Teal angelion tee.jpg', 1050],
      ['Vinatage white tee.jpg', 800],
      ['Washed Cotton Faux 2-Piece Long Sleeve T-Shirt with Pocket.jpg', 1600],
      ['blackndwhite_stripedshirt.jpg', 900],
      ['charcoal layered long sleeve.jpg', 1400],
      ['dropshoulder_greyshirt.jpg', 1000],
      ['japanese print tee.jpg', 1150],
      ['naruto tee.jpg', 1250],
      ['oversized_blacktshirt.jpg', 950],
      ['phoebe bridgers tee.jpg', 1300],
      ['pink_tshirt.jpg', 700],
      ['purple_tshirt.jpg', 750],
      ['skyblue_tshirt.jpg', 800],
      ['tshirt_blue.jpg', 850],
      ['venom tee.jpg', 1350]
    ] }
];

const categoryLabels = {
  'hoodies': 'Hoodies',
  'pants': 'Pants',
  'socks': 'Socks',
  't-shirts': 'T-shirts'
};

const products = imageCatalog.reduce(function (all, group) {
  group.files.forEach(function (item) {
    const file = item[0];
    const price = item[1];
    const name = file.replace(/\.jpg$/i, '').replace(/_/g, ' ').trim();
    all.push({
      id: all.length + 1,
      name: name,
      category: group.category,
      price: price,
      size: group.size,
      condition: 'Good',
      image: 'resources/Images/' + group.folder + '/' + encodeURIComponent(file),
      desc: name
    });
  });
  return all;
}, []);

function formatPrice(n) {
  return 'Rs ' + n.toLocaleString('en-US');
}

function cardHTML(p) {
  return '<article class="card">' +
    '<a href="product.html?id=' + p.id + '">' +
    '<div class="thumb" style="background-image:url(\'' + p.image + '\')"><span class="tag">' + p.condition + '</span></div>' +
    '<h3>' + p.name + '</h3></a>' +
    '<p class="meta">Size ' + p.size + ', ' + categoryLabels[p.category] + '</p>' +
    '<div class="row"><strong>' + formatPrice(p.price) + '</strong>' +
    '<button class="btn small" data-add="' + p.id + '">Add to cart</button></div></article>';
}