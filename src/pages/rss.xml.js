import rss from '@astrojs/rss';
import { getSortedPosts } from '../lib/posts';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context) {
  const posts = await getSortedPosts();

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    // context.site 에는 astro.config 의 site 가 들어옵니다. base 는 link 에서 처리합니다.
    site: context.site,
    customData: '<language>ko-kr</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.updatedDate ?? post.data.pubDate,
      categories: post.data.tags,
      link: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/posts/${post.id}`,
    })),
  });
}
