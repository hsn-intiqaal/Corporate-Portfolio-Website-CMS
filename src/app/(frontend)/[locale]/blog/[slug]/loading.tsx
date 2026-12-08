export default function LoadingArticle() {
  return (
    <article aria-busy="true" className="animate-pulse">
      <p className="sr-only" role="status">
        جاري تحميل المقال | Loading article
      </p>
      <header className="bg-soft pt-10 pb-12 sm:pt-14">
        <div className="container-site max-w-4xl">
          <div className="mb-6 h-4 w-24 rounded bg-line" aria-hidden="true" />
          <div className="h-10 w-3/4 rounded bg-line sm:h-14" aria-hidden="true" />
          <div className="mt-5 h-5 max-w-2xl rounded bg-line" aria-hidden="true" />
          <div className="mt-6 h-4 w-48 rounded bg-line" aria-hidden="true" />
        </div>
      </header>
      <div className="container-site max-w-6xl">
        <div className="-mt-2 aspect-[16/9] w-full rounded-2xl bg-line" aria-hidden="true" />
      </div>
      <div className="container-site max-w-6xl py-12">
        <div className="max-w-3xl space-y-4" aria-hidden="true">
          <div className="h-5 w-full rounded bg-line" />
          <div className="h-5 w-11/12 rounded bg-line" />
          <div className="h-5 w-4/5 rounded bg-line" />
          <div className="mt-8 h-40 rounded-2xl bg-line" />
        </div>
      </div>
    </article>
  )
}
