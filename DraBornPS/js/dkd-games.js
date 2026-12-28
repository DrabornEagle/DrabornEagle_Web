// One order for the home carousel, saved profiles, search, store and library.
DKD.catalog.unshift(
  {
    id: 'drabornsurvival', title: 'DraBornSurvival', art: 'survival',
    tag: 'Survival', subtitle: 'Dişli Ay yükseliyor.', multiplayer: true,
    description: 'Dostlarınla kaleni kur. Dişli Ay yükseldiğinde beş kadim devi birlikte alt edin.',
    price: 0, size: 0, accent: '#8de7ff', installed: true, external: true, externalUrl: '/DraBornSurvival/'
  },
  {
    id: 'drabornplatform', title: 'DraBornPlatform', art: 'platform',
    tag: 'Platformer', subtitle: 'Gökyüzü Macerası', multiplayer: true,
    description: 'Gökyüzü adalarında arkadaşlarınla yarış, kristalleri topla ve Ay Canavarı’ndan kaç.',
    price: 0, size: 0, accent: '#ffc679', installed: true, external: true, externalUrl: '/DraBornPlatform/'
  }
);
DKD.artMap.survival = 'assets/wallpapers/dkd-survival-v073.webp';
DKD.artMap.platform = '/DraBornPlatform/art/islands.webp';
DKD.featuredGames = ['drabornsurvival', 'drabornplatform', 'last-mile', 'shift-error'];
DKD.byFeatured = (first, second) => {
  const rank = game => {
    const position = DKD.featuredGames.indexOf(game.id || game);
    return position < 0 ? DKD.featuredGames.length : position;
  };
  return rank(first) - rank(second);
};
DKD.catalog.sort(DKD.byFeatured);
