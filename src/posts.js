import { getCollection } from 'astro:content'

// Every published post, newest first.
export const allPosts = async () =>
  (await getCollection('posts', ({ data }) => !data.draft)).sort((a, b) => b.data.date - a.data.date)

export const longDate = (date) => date.toLocaleDateString('en', { dateStyle: 'long', timeZone: 'UTC' })
