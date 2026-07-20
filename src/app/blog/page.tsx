import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import { getAllPosts } from "../../../lib/posts";

export default function Blog() {

  const posts = getAllPosts();
  
  //
 


  
  
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">一覧</h1>

      <ul className="space-y-4">
  {posts.map((post) => (
<li key={post.slug} className="mb-4">

  {/* タイトル → 記事ページ */}
  <Link href={`/blog/${post.slug}`} className="text-blue-500 underline">
    {post.title}
  </Link>

  <p className="text-gray-500">（{post.date}）</p>

  {/* カテゴリ → カテゴリページ */}
  <Link href={`/blog/category/${post.category}`}>
    <p className="text-sm text-gray-400 underline">
      {post.category}
    </p>
  </Link>

</li>
  ))}
</ul>
    </main>
  );
}

/*
このページでの役割は「ブログ一覧ページを作成すること」
1.postsフォルダを見ること
2.記事一覧を取得すること
3.タイトルと日付を取り出すこと
4.画面に出力すること
*/
