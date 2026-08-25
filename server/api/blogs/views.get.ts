export default defineEventHandler(async (): Promise<Record<string, number>> => {
  try {
    const slugs = await listBlogSlugs()
    const storage = useStorage('views')

    const entries = await Promise.all(
      slugs.map(async (slug): Promise<[string, number] | null> => {
        const meta = await readContentAsset<{ viewCount?: number, isPublished?: boolean }>(`blogs/${slug}/meta.json`)

        if (!meta?.isPublished)
          return null

        const liveCount = await storage.getItem<number>(slug).catch(() => null)

        return [slug, liveCount ?? meta.viewCount ?? 0]
      }),
    )

    return Object.fromEntries(entries.filter((e): e is [string, number] => e !== null))
  }
  catch {
    throw createError({ statusCode: 500, statusMessage: 'Failed to fetch view counts' })
  }
})
