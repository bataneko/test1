import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";

export default async function Post({ params }: any) {
  const { slug } = await params;

  const fullPath = path.join(process.cwd(), "posts", `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const processedContent = await remark()
  .use(remarkMath)
  .use(remarkRehype)
  .use(rehypeKatex)
  .use(rehypeStringify)
  .process(content);
  const contentHtml = processedContent.toString();

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">{data.title}</h1>
      <p className="mb-6 text-gray-500">{data.date}</p>

      <article
        className="prose lg:prose-lg"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    </main>
  );
}