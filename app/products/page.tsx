import products from '../../data/products.json'

export const dynamic = 'force-static'

export default function Products() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">محصولات</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(p => (
          <article key={p.id} className="rounded-2xl overflow-hidden border border-white/10">
            <img src={p.image} alt={p.title} className="w-full h-56 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="opacity-70">{p.price.toLocaleString('fa-IR')} </p>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
