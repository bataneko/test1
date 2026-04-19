import fs from "fs";
import path from "path";
import matter from "gray-matter";

export default async function CategoryPage({ params }: any) {
  const { category } = await params;

  const postsDirectory = path.join(process.cwd(), "posts");
  const fileNames = fs.readdirSync(postsDirectory);

  const posts = fileNames.map((fileName) => {
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(fileContents);

    return {
      title: data.title,
      date: data.date,
      slug: fileName.replace(".md", ""),
      category: data.category,
    };
  });

  const filteredPosts = posts.filter(
    (post) => post.category === category
  );

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-4">
        {category}
      </h1>

      <ul>
        {filteredPosts.map((post) => (
          <li key={post.slug}>
            {post.title}（{post.date}）
          </li>
        ))}
      </ul>
    </main>
  );
}