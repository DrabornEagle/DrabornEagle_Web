// One order for the home carousel, saved profiles, search, store and library.
DKD.catalog.unshift(
  {
    id: 'drabornsurvival', title: 'DraBornSurvival', art: 'survival',
    tag: 'Survival', subtitle: 'Dişli Ay yükseliyor.', multiplayer: true,
    description: 'Dostlarınla kaleni kur. Dişli Ay yükseldiğinde beş kadim devi birlikte alt edin.',
    price: 0, size: 0, accent: '#8de7ff', installed: true, external: true, externalUrl: '/DraBornSurvival/'
  },
  {
    id: 'draborncraft-pixel', title: 'DraBornCraft-Pixel', art: 'craftpixel3',
    tag: 'Survival', subtitle: 'Üç boyut, tek dünya.', multiplayer: true,
    description: 'Aynı dünyayı 2D, 2.5D ve 3D olarak oyna. Arkadaşına katıl, sekiz dev muhafızla dövüş ve Dünya Yutan Umbrax’ı durdur.',
    price: 0, size: 0, accent: '#ff9f3a', installed: true, external: true, externalUrl: '/DraBornCraft-Pixel/'
  },
  {
    id: 'draborncraft2d', title: 'DraBornCraft2D', art: 'craft2d',
    tag: 'Survival', subtitle: 'Dünyayı katla.', multiplayer: true,
    description: '2D ile 2.5D arasında katlanan dünyada evini kur, arkadaşlarınla sekiz dev koruyucuyu yen ve Gökyutan’ı durdur.',
    price: 0, size: 0, accent: '#ffb347', installed: true, external: true, externalUrl: '/DraBornCraft2D/'
  },
  {
    id: 'drabornrun', title: 'DraBornRun', art: 'run',
    tag: 'Platformer', subtitle: 'Her kapı yeni bir boyut.', multiplayer: true,
    description: 'Neon tünellerden piksel dünyalarına koş. Her kapıda değişen parkurda devlerden kaç.',
    price: 0, size: 0, accent: '#5aeaff', installed: true, external: true, externalUrl: '/DraBornGames/DraBornRun/', keepConsoleBar: true
  },
  {
    id: 'drabornrunner', title: 'DraBornRunner', art: 'runner',
    tag: 'Platformer', subtitle: 'Gök adalarında kovalamaca.', multiplayer: true,
    description: 'Gök adaları arasında sıçra, gizli yolları keşfet ve arkadaşlarınla Ay Canavarı’ndan kaç.',
    price: 0, size: 0, accent: '#ffac69', installed: true, external: true, externalUrl: '/DraBornGames/DraBornRunner/'
  },
  {
    id: 'drabornplatform', title: 'DraBornPlatform', art: 'platform',
    tag: 'Platformer', subtitle: 'Gökyüzü Macerası', multiplayer: true,
    description: 'Gökyüzü adalarında arkadaşlarınla yarış, kristalleri topla ve Ay Canavarı’ndan kaç.',
    price: 0, size: 0, accent: '#ffc679', installed: true, external: true, externalUrl: '/DraBornGames/DraBornPlatform/'
  }
);
DKD.artMap.survival = 'assets/wallpapers/dkd-survival-v073.webp';
DKD.artMap.run = 'assets/wallpapers/dkd-run.webp';
DKD.artMap.runner = 'assets/wallpapers/dkd-runner.webp';
DKD.artMap.platform = '/DraBornGames/DraBornPlatform/art/islands.webp';
DKD.artMap.craft2d = 'assets/wallpapers/dkd-craft2d-gokyutan.webp';
DKD.artMap.craftpixel3 = 'assets/wallpapers/dkd-craft-umbrax.webp';
DKD.featuredGames = ['drabornsurvival', 'draborncraft-pixel', 'draborncraft2d', 'drabornrun', 'drabornrunner', 'drabornplatform', 'last-mile', 'shift-error'];
DKD.byFeatured = (first, second) => {
  const rank = game => {
    const position = DKD.featuredGames.indexOf(game.id || game);
    return position < 0 ? DKD.featuredGames.length : position;
  };
  return rank(first) - rank(second);
};
DKD.catalog.sort(DKD.byFeatured);
