window.__ModuleLoader__.load({
  id: 'newma-stock-dsh',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const panelId = 'newma-stock'
    const origin = 'http://127.0.0.1:9988'
    const views = [
      ['/mods/stock-candidates?market=CN', 'A 股综合选股'],
      ['/mods/stock-research', '公司研究档案'],
      ['/mods/strategy-validation', '策略验证'],
    ]

    function WorkspacePanel() {
      const [status, setStatus] = React.useState('')

      async function checkConnection() {
        setStatus('正在检查本机服务…')
        try {
          const response = await fetch('/newma-stock/health', {
            method: 'POST',
            headers: { 'X-Newma-Connection-Check': '1' },
            cache: 'no-store',
            signal: AbortSignal.timeout(16000),
          })
          if (response.status === 409) {
            setStatus('该实例仅接受 Newma Desk 签名访问。请从 Desk 打开，或连接允许本机访问的股票研究实例。')
            return
          }
          if (response.status === 200) {
            setStatus('股票研究服务已连接，行情数据服务尚未就绪。请检查股票服务的数据地址。')
            return
          }
          if (response.status !== 204) throw new Error('Service unavailable')
          setStatus('股票研究服务已连接。行情覆盖请在工作区查看。')
        } catch {
          setStatus('无法连接本机服务。请确认服务已启动并监听 ' + origin + '，再重试。')
        }
      }

      return h('section', {
        'aria-labelledby': panelId + '-title',
        style: { padding: '24px', overflow: 'auto', overflowWrap: 'anywhere', color: 'var(--dsw-alias-label-primary)' },
      },
      h('h1', { id: panelId + '-title' }, '股票研究'),
      h('p', null, '先启动本机服务（' + origin + '）。工作区在新标签页打开。'),
      h('button', { type: 'button', onClick: checkConnection, disabled: status === '正在检查本机服务…' }, '检查连接'),
      h('p', { role: 'status' }, status),
      h('nav', { 'aria-label': '股票研究工作区' },
        h('ul', { style: { display: 'grid', gap: '12px', paddingInlineStart: '24px' } },
          views.map(([path, label]) => h('li', { key: path },
            h('a', {
              href: origin + path,
              target: '_blank',
              rel: 'noopener noreferrer',
              style: { color: 'var(--dsw-alias-label-primary)', textDecoration: 'underline' },
            }, label))))))
    }

    function SidebarIcon() {
      return h('span', { 'aria-hidden': true, style: { fontSize: '0.9em' } }, '股')
    }

    function apply(ctx) {
      const removeSidebar = ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist', id: panelId, order: 18, label: '股票研究',
      }, SidebarIcon))
      const removePanel = ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main', key: panelId,
      }, WorkspacePanel))

      return () => {
        if (typeof removePanel === 'function') removePanel()
        if (typeof removeSidebar === 'function') removeSidebar()
      }
    }

    const inject = ['slots']
    apply.inject = inject
    return { apply, inject }
  },
})
