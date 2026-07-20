import Link from "next/link";

/*
2026.4.20　サイト構築アレンジ
 */
export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-4">ナレッジベース</h1>
      <p className="mb-6">編入と創作の記録</p>

      <Link href="/blog" className="text-blue-500 underline">
        ページを進める
      </Link>
    </main>
  );
}