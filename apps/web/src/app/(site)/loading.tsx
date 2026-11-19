export default function StorefrontLoading() {
  return (
    <section role="status" aria-label="Loading the collection" className="mx-auto px-4 py-14 md:px-10 xl:px-20">
      <span className="sr-only">Loading, please wait…</span>
      <div aria-hidden="true">
        <div className="loading-silk mb-4 h-3 w-28 rounded-full" />
        <div className="loading-silk mb-5 h-12 w-3/4 max-w-lg rounded-xl" />
        <div className="loading-silk mb-12 h-4 w-full max-w-md rounded-full" />
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => <div key={i} className="rounded-[22px] border border-line bg-white/60 p-2.5"><div className="loading-silk aspect-[3/4] rounded-2xl" /><div className="loading-silk mt-4 h-4 w-4/5 rounded-full" /><div className="loading-silk mt-3 h-3 w-2/3 rounded-full" /><div className="loading-silk mt-5 h-11 rounded-full" /></div>)}
        </div>
      </div>
    </section>
  );
}
