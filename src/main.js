export const name = 'newma-stock'
const route = '/newma-stock/health'
const upstream = 'http://127.0.0.1:9988/api/v1/health'

async function checkConnection(req, res) {
  if (req.url !== route) {
    res.writeHead(404).end()
    return
  }
  if (req.method !== 'POST') {
    res.writeHead(405, { allow: 'POST' }).end()
    return
  }
  if (req.headers['sec-fetch-site'] !== 'same-origin' || req.headers['x-newma-connection-check'] !== '1') {
    res.writeHead(403).end()
    return
  }

  let status = 503
  try {
    const response = await fetch(upstream, {
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    })
    if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
      const payload = await response.json()
      if (payload.ok === true && payload.data?.service === 'instock-analysis') {
        const access = response.headers.get('x-instock-access-mode')
        if (access === 'desk-required') status = 409
        if (access === 'local-compatible' && payload.data.status === 'ok') {
          status = payload.data.market_data?.status === 'ready' ? 204 : 200
        }
      }
    } else {
      await response.body?.cancel()
    }
  } catch {
    status = 503
  }
  res.writeHead(status, { 'cache-control': 'no-store' }).end()
}

export function apply(ctx) {
  ctx.inject(['webServer'], child => {
    child.effect(() => child.webServer.register({
      kind: 'prefix',
      path: route,
      handler: checkConnection,
    }), 'newma-stock connection check')
  })
}
