import type { Post } from "@/content/posts"

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.url} className="panel">
          <time dateTime={post.date} className="text-sm text-muted-foreground">
            {formatDate(post.date)}
          </time>
          <h3 className="mt-1 text-xl">
            <a href={post.url} className="hover:text-primary">
              {post.title}
            </a>
          </h3>
          <p className="mt-2 text-muted-foreground">{post.summary}</p>
        </li>
      ))}
    </ul>
  )
}
