import type { IBlogSerialized } from '~/models/serialized'
import type { ITocItem } from '~/models/toc'

type TLang = 'en' | 'pl'

const LANGS: TLang[] = ['en', 'pl']

export default defineEventHandler(async (event): Promise<IBlogSerialized> => {
  const slug = getRouterParam(event, 'slug')

  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'Blog slug is required' })
  }

  const requested = getQuery(event).lang
  const langs: TLang[] = requested === 'en' || requested === 'pl'
    ? [requested]
    : LANGS

  try {
    const meta = await readContentAsset<Omit<IBlogSerialized, 'value' | 'content' | 'tableOfContents'>>(`blogs/${slug}/meta.json`)

    if (!meta) {
      throw createError({ statusCode: 404, statusMessage: 'Blog not found' })
    }

    const content = { en: '', pl: '' }
    const tableOfContents = { en: [] as ITocItem[], pl: [] as ITocItem[] }

    await Promise.all(langs.map(async (lang) => {
      const source = await readContentRaw(`blogs/${slug}/${lang}.md`)
      const rendered = await renderMarkdown(source ?? '', `${slug}:${lang}`, meta.title[lang])
      content[lang] = rendered.html
      tableOfContents[lang] = rendered.toc
    }))

    const viewsStorage = useStorage('views')
    const liveCount = await viewsStorage.getItem<number>(slug)
    const viewCount = liveCount ?? meta.viewCount ?? 0

    return {
      ...meta,
      value: slug,
      content,
      tableOfContents,
      viewCount,
    }
  }
  catch (error: any) {
    if (error.statusCode)
      throw error
    throw createError({ statusCode: 500, statusMessage: 'Failed to fetch blog' })
  }
})
