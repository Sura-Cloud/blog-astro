import rss from '@astrojs/rss'
import { allPosts } from '../posts.js'
import { site } from '../site.js'

export const GET = async (context) =>
  rss({
    title: site.title,
    description: site.description,
    site: context.site,
    items: (await allPosts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/posts/${id}/`,
    })),
  })
