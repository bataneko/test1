import fs from "fs";
import path from "path";
import matter from "gray-matter";

export function getAllPosts(){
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
            ...data,
            slug: fileName.replace(".md", ""),
            };
        });
         //日付順に記事をソート
      posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      return posts;
  
}
