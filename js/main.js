(function () {
  // ---- Mobile nav toggle ----
  var toggle = document.getElementById('mobileToggle');
  var mobileNav = document.getElementById('mobileNav');

  function closeMobileNav() {
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('is-open');
  }

  toggle.addEventListener('click', function () {
    var open = !toggle.classList.contains('is-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    mobileNav.classList.toggle('is-open', open);
  });

  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMobileNav);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 900) closeMobileNav();
  });

  // ---- Marquee content ----
  var marqueeBase = [
    'nail studio',
    'luz beauty',
    'nantes 44',
    'sur rendez-vous',
    'capsule acrylique · semi-perm · nail art',
  ];
  var marqueeItems = marqueeBase.concat(marqueeBase);
  var marqueeTrack = document.getElementById('marqueeTrack');
  marqueeTrack.innerHTML = marqueeItems
    .map(function (item) {
      return '<span>' + item + '<span class="sep">✦</span></span>';
    })
    .join('');

  // ---- Services ----
  var services = [
    { num: '01', name: 'Manucure russe F/H', desc: 'Limage, cuticules, soin nourrissant.', duration: '45 min', price: '15€' },
    { num: '02', name: 'Semi-permanent', desc: 'Tenue 2 à 3 semaines, finition brillante.', duration: '1h30', price: 'À partir de 25€' },
    { num: '03', name: 'Capsule acryliques', desc: 'Allongement & renforcement, forme au choix (amande, ballerine, carré).', duration: '1h30', price: 'À partir de 30€' },
    { num: '04', name: 'Nail art personnalisé', desc: 'French, chromes, motifs, strass… Conçu avec vous, consultation préalable.', duration: 'Variable', price: '+5€' },
    { num: '05', name: 'Dépose & réparation', desc: 'Dépose +10€. Réparation gratuite sous 1 semaine, +5€ au-delà de 2 semaines.', duration: 'Variable', price: 'Dès 5€' },
  ];
  var servicesPanel = document.getElementById('servicesPanel');
  servicesPanel.innerHTML = services
    .map(function (svc) {
      return (
        '<div class="service-row">' +
        '<div class="service-num">' + svc.num + '</div>' +
        '<div class="service-name"><h3>' + svc.name + '</h3></div>' +
        '<div class="service-desc">' + svc.desc + '</div>' +
        '<div class="service-duration">' + svc.duration + '</div>' +
        '<div class="service-price">' + svc.price + '</div>' +
        '</div>'
      );
    })
    .join('');

  // ---- Portfolio ----
  var stripeDefault = 'repeating-linear-gradient(135deg, #F2C4CE 0 14px, #E89DAE 14px 28px)';
  var stripeBeige = 'repeating-linear-gradient(135deg, #F5EFE6 0 14px, #E8D5C4 14px 28px)';
  var stripeCocoa = 'repeating-linear-gradient(135deg, #6B4F3A 0 14px, #3F2E22 14px 28px)';

  var portfolioItems = [
    { label: 'Nail art fleurs bleues', src: 'assets/real-01.png', col: 'span 3', row: 'span 2', radius: '1.5rem', stripe: stripeDefault },
    { label: 'French jaune pois', src: 'assets/real-02.png', col: 'span 3', row: 'span 1', radius: '1.5rem', stripe: stripeBeige },
    { label: 'Nœuds roses délicats', src: 'assets/real-03.jpeg', col: 'span 2', row: 'span 1', radius: '1.5rem', stripe: stripeCocoa },
    { label: 'Nail art doré', src: 'assets/real-04.jpeg', col: 'span 1', row: 'span 1', radius: '999px', stripe: stripeDefault },
    { label: 'Fleurs bleues 3D', src: 'assets/real-05.jpeg', col: 'span 2', row: 'span 2', radius: '1.5rem', stripe: stripeBeige },
    { label: 'Glitter bleu nuit', src: 'assets/real-06.jpeg', col: 'span 2', row: 'span 1', radius: '1.5rem', stripe: stripeDefault },
    { label: 'Pois rouge & blanc', src: 'assets/real-07.png', col: 'span 2', row: 'span 1', radius: '1.5rem', stripe: stripeCocoa },
    { label: 'French nude satin', src: 'assets/real-08.png', col: 'span 2', row: 'span 1', radius: '1.5rem', stripe: stripeDefault },
    { label: 'French jaune nude', src: 'assets/real-09.png', col: 'span 2', row: 'span 1', radius: '1.5rem', stripe: stripeBeige },
  ];
  var portfolioGrid = document.getElementById('portfolioGrid');
  portfolioGrid.innerHTML = portfolioItems
    .map(function (p) {
      var style =
        'grid-column:' + p.col + ';grid-row:' + p.row + ';border-radius:' + p.radius + ';background:' + p.stripe + ';';
      return (
        '<div class="portfolio-item" style="' + style + '">' +
        '<img src="' + p.src + '" alt="' + p.label + '" loading="lazy" />' +
        '</div>'
      );
    })
    .join('');
})();
