let handlerPromise;

export default async function handler(req, res) {
  handlerPromise ??= import('../dist/veincare/server/server.mjs').then((m) => m.reqHandler);
  const reqHandler = await handlerPromise;
  return reqHandler(req, res);
}
