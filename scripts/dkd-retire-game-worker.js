// Release only the previous game scope. Leave player data and the new worker intact.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const scope = new URL(self.registration.scope);
  if (!/^\/DraBorn(?:Run|Runner|Platform|World|Verse|Lands|Land\/Office)\/$/.test(scope.pathname)) return;
  await self.registration.unregister();
  const clients = await self.clients.matchAll({type:'window', includeUncontrolled:true});
  await Promise.all(clients.map(client => {
    const address = new URL(client.url);
    if (address.origin !== scope.origin || !address.pathname.startsWith(scope.pathname)) return;
    return client.navigate('/DraBornGames' + address.pathname + address.search + address.hash).catch(() => {});
  }));
})()));
