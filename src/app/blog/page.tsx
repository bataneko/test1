import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";

export default function Blog() {

  // postsフォルダのパスを取得（どこから記事を読むか決定するため）
  const postsDirectory = path.join(process.cwd(), "posts");

  // ファイル名の一覧を取得
  const fileNames = fs.readdirSync(postsDirectory);

  // fileNamesの配列を1つずつ処理して、新しい配列(posts)を作る
  const posts = fileNames.map((fileName) => {

    // postDirectoryとfileNameをつなげて、１つの完全なパスを作ってる
    const fullPath = path.join(postsDirectory, fileName);

    // fullPathのファイルの中身をutf-8形式で読み取って、fillContentsに入れてる。（文字列の抽出）
    const fileContents = fs.readFileSync(fullPath, "utf8");

    // Markdownをmatterで解析して、メタデータ(data)と本文(content)に分ける
    // 今はdata(タイトル・日付)だけを使っている
    const { data } = matter(fileContents);

    return {
      title: data.title,
      date: data.date,
      slug: fileName.replace(".md", ""),
      category: data.category,
      subcategory: data.subcategory,
    };
  });

  //日付順に記事をソート
  posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  //
  const programmingPosts = posts.filter(
    (post)=> post.category === "programming"
  );


  
  
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">一覧</h1>

      <ul className="space-y-4">
  {programmingPosts.map((post) => (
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
