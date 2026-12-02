import { useState } from 'react'
import './App.css'

// 数据来源：2026-12-02 自检原文（DSH 0.2.2-rc.5，12 个第三方插件）
const PLUGINS = [
  { name: 'billion-context', version: '0.1.218', status: 'PASS' },
  { name: '@openviking/dsh-memory-plugin', version: '0.5.29', status: 'PASS' },
  { name: 'dsh-context', version: '0.75.1', status: 'WARN' },
  { name: 'dsh-better-sidebar', version: '0.28.0', status: 'PASS' },
  { name: 'dsh-find-plugins', version: '0.3.0', status: 'PASS' },
  { name: 'dsh-plugin-autoupdate', version: '0.3.2', status: 'PASS' },
  { name: 'dsh-smooth-stream', version: '0.7.0', status: 'PASS' },
  { name: 'dsh-builtin-browser', version: '1.0.1', status: 'PASS' },
  { name: 'dsh-notify-me', version: '1.28.7', status: 'PASS' },
  { name: 'dsh-office-tools', version: '1.0.9', status: 'PASS' },
  { name: 'dshmarket', version: '1.70.1', status: 'PASS' },
  { name: '@agents-anywhere/dsh-bridge-next', version: '2.1.0', status: 'PASS' },
]

const FILTERS = ['全部', 'PASS', 'WARN']

function App() {
  const [keyword, setKeyword] = useState('')
  const [filter, setFilter] = useState('全部')

  const kw = keyword.trim().toLowerCase()
  const shown = PLUGINS.filter((p) => {
    const hitKeyword = !kw || p.name.toLowerCase().includes(kw)
    const hitStatus = filter === '全部' || p.status === filter
    return hitKeyword && hitStatus
  })

  const passCount = PLUGINS.filter((p) => p.status === 'PASS').length
  const warnCount = PLUGINS.length - passCount

  return (
    <main className="wrap">
      <header className="head">
        <h1>DSH 插件速查</h1>
        <p className="sub">
          12 个第三方插件的版本与自检结果 · 数据来源：DSH 0.2.2-rc.5 自检（2026-12-02）
        </p>
      </header>

      <div className="toolbar">
        <input
          className="search"
          type="search"
          placeholder="搜索插件名，例如 browser / office"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <div className="filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={filter === f ? 'chip on' : 'chip'}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="stats">
        共 {PLUGINS.length} 个 · PASS {passCount} · WARN {warnCount} · 当前显示 {shown.length} 个
      </div>

      {shown.length === 0 ? (
        <p className="empty">没有匹配的插件，换个关键词试试。</p>
      ) : (
        <ul className="list">
          {shown.map((p) => (
            <li key={p.name} className="card">
              <span className="name">{p.name}</span>
              <span className="meta">
                <code className="ver">{p.version}</code>
                <span className={p.status === 'PASS' ? 'badge ok' : 'badge warn'}>
                  {p.status}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}

      <footer className="foot">
        静态页面，无后端 · 关键词过滤与状态筛选都在浏览器里完成
      </footer>
    </main>
  )
}

export default App