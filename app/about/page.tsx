export const dynamic = 'force-static'
export default function About() {
  return (
    <main className="p-6 prose prose-invert max-w-none rtl">
      <h1>دربارهٔ فروشگاه</h1>
      <p>این یک اسکلت تمیز Next.js 15.5 + React 19 است که برای دیپلوی فوری روی Vercel آماده شده.</p>
      <ul>
        <li>ESLint 9 + eslint-config-next 15.5 (بدون ERESOLVE)</li>
        <li>Tailwind از پیش پیکربندی‌شده</li>
        <li>Analytics ورسل متصل</li>
      </ul>
    </main>
  )
}
