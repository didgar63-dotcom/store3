import Link from 'next/link'
import products from '../data/products.json'

export default function Page() {
  return (
    <main className="min-h-screen">
      <header className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">بوتیک لاکچری</h1>
        <nav className="space-x-4 space-x-reverse">
          <Link className="underline/20 hover:underline" href="/products">محصولات</Link>
          <Link className="underline/20 hover:underline" href="/about">درباره</Link>
        </nav>
      </header>

      <section className="px-6 py-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">فروشگاهی برای سلیقه‌های بسیار خاص</h2>
        <p className="text-lg opacity-80 max-w-2xl leading-8">
          این نسخهٔ پایه، آمادهٔ دیپلوی روی ورسل است و بدون هیچ تنظیم اضافه بیلد می‌شود.
          بعداً می‌توانید پرداخت، احراز هویت، و CMS را اضافه کنید.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {products.slice(0,3).map((p) => (
            <div key={p.id} className="rounded-2xl overflow-hidden border border-white/10">
              <img src={p.image} alt={p.title} className="w-full h-56 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="opacity-70">{p.price.toLocaleString('fa-IR')} </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
