import markdownIt from 'markdown-it'
import markdownItAnchor from 'markdown-it-anchor'
import { createHighlighterCore } from 'shiki/core'
import { createOnigurumaEngine } from 'shiki/engine/oniguruma'
import type { ITocItem } from '~/models/toc'

export interface RenderedMarkdown {
  html: string
  toc: ITocItem[]
}

let _hlPromise: ReturnType<typeof createHighlighterCore> | null = null

function ensureHighlighter() {
  if (!_hlPromise) {
    _hlPromise = createHighlighterCore({
      themes: [
        import('@shikijs/themes/github-light'),
        import('@shikijs/themes/github-dark'),
      ],
      langs: [
        import('@shikijs/langs/bash'),
        import('@shikijs/langs/css'),
        import('@shikijs/langs/docker'),
        import('@shikijs/langs/html'),
        import('@shikijs/langs/javascript'),
        import('@shikijs/langs/json'),
        import('@shikijs/langs/python'),
        import('@shikijs/langs/sql'),
        import('@shikijs/langs/typescript'),
        import('@shikijs/langs/vue'),
        import('@shikijs/langs/yaml'),
      ],
      engine: createOnigurumaEngine(() => import('shiki/wasm')),
    })
  }

  return _hlPromise
}

let _md: ReturnType<typeof markdownIt> | null = null

function buildMd(hl: Awaited<ReturnType<typeof createHighlighter>>) {
  if (_md)
    return _md

  _md = markdownIt({
    html: false,
    linkify: true,
    breaks: false,
    highlight(str, lang) {
      const supported = hl.getLoadedLanguages().includes(lang as never)
      try {
        return hl.codeToHtml(str, {
          lang: supported
            ? lang
            : 'text',
          themes: { light: 'github-light', dark: 'github-dark' },
          defaultColor: 'light-dark()',
        })
      }
      catch {
        return `<pre><code>${_md!.utils.escapeHtml(str)}</code></pre>`
      }
    },
  })

  _md.use(markdownItAnchor, {
    level: [2, 3],
    slugify: (str: string) => str
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/\p{Mn}/gu, '')
      .replace(/[^\w\s-]/g, '')
      .replace(/_/g, '-')
      .replace(/\s+/g, '-'),
  })

  const defaultLinkOpen: (tokens: any, idx: number, options: any, env: any, self: any) => string
    = _md.renderer.rules.link_open

      || ((tokens: any, idx: number, options: any, _env: any, self: any) => self.renderToken(tokens, idx, options))

  _md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const href = tokens[idx].attrGet('href') || ''
    if (/^https?:\/\//.test(href)) {
      tokens[idx].attrSet('target', '_blank')
      tokens[idx].attrSet('rel', 'noopener noreferrer')
    }

    return defaultLinkOpen(tokens, idx, options, env, self)
  }

  _md.renderer.rules.image = (tokens, idx, options, env: { fallbackAlt?: string }, self) => {
    const token = tokens[idx]
    const src = token.attrGet('src') || ''
    let alt = self.renderInlineAsText(token.children ?? [], options, env).trim()
    if (!alt)
      alt = env?.fallbackAlt || 'Article illustration'
    const title = token.attrGet('title')
    const escapedSrc = _md!.utils.escapeHtml(src)
    const escapedAlt = _md!.utils.escapeHtml(alt)
    const titleAttr = title
      ? ` title="${_md!.utils.escapeHtml(title)}"`
      : ''

    return `<img src="${escapedSrc}" alt="${escapedAlt}" loading="lazy" decoding="async"${titleAttr}>`
  }

  return _md
}

function extractToc(tokens: ReturnType<ReturnType<typeof markdownIt>['parse']>): ITocItem[] {
  const toc: ITocItem[] = []
  let mainLevel = 0
  let subLevel = 0

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    if (token.type !== 'heading_open')
      continue
    if (token.tag !== 'h2' && token.tag !== 'h3')
      continue

    const id = token.attrGet('id') ?? ''
    const inline = tokens[i + 1]
    const title = (inline?.children ?? [])
      .filter(t => t.type === 'text' || t.type === 'code_inline')
      .map(t => t.content)
      .join('')

    if (token.tag === 'h2') {
      mainLevel++
      subLevel = 0
      toc.push({ id, title, mainLevel, subLevel: null })
    }
    else {
      subLevel++
      toc.push({ id, title, mainLevel, subLevel })
    }
  }

  return toc
}

const renderCache = new Map<string, RenderedMarkdown>()

export async function renderMarkdown(source: string, cacheKey?: string, fallbackAlt?: string): Promise<RenderedMarkdown> {
  const resolvedKey = cacheKey
    ? fallbackAlt
      ? `${cacheKey}:${fallbackAlt}`
      : cacheKey
    : undefined

  if (resolvedKey) {
    const cached = renderCache.get(resolvedKey)
    if (cached)
      return cached
  }

  const hl = await ensureHighlighter()
  const md = buildMd(hl)

  const env: { fallbackAlt?: string } = fallbackAlt
    ? { fallbackAlt }
    : {}
  const tokens = md.parse(source, env)
  const toc = extractToc(tokens)
  const html = md.render(source, env)

  const result: RenderedMarkdown = { html, toc }
  if (resolvedKey)
    renderCache.set(resolvedKey, result)

  return result
}
