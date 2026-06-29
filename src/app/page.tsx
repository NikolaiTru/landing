import Image from "next/image";

const benefits = [
  {
    title: "Находит связи партнёрств",
    description:
      "Анализирует аудиторию, геолокацию и интересы — и подбирает креаторов, которые реально подходят вашему бизнесу.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
        />
      </svg>
    ),
  },
  {
    title: "Упаковывает идеи",
    description:
      "Превращает данные в готовые форматы коллабораций: от обзора кофейни до серии сторис с промокодом.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
        />
      </svg>
    ),
  },
  {
    title: "Доказательная база",
    description:
      "Прогноз охвата, вовлечённости и ROI — чтобы вы приходили к партнёру не с «давайте попробуем», а с цифрами.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
        />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Шапка */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-lg font-semibold tracking-tight">CollabFound</span>
        <a
          href="#contact"
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          Связаться
        </a>
      </header>

      {/* Герой — главный экран */}
      <section className="mx-auto max-w-5xl px-6 pb-24 pt-16 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
              Аналитическая платформа
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl md:leading-tight">
              Партнёрства между креаторами и&nbsp;вашим бизнесом — на&nbsp;основе данных
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
              Мы находим связи, упаковываем идеи коллабораций и даём доказательную базу —
              чтобы вы приходили к партнёру с готовым предложением, а не с догадками.
            </p>
            <a
              href="#contact"
              className="mt-10 inline-flex items-center rounded-full bg-accent px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Получить демо
            </a>
          </div>
          <div className="flex justify-center md:justify-end">
            <Image
              src="/hero-image.png"
              alt="CollabFound — партнёрства на основе данных"
              width={663}
              height={1024}
              className="w-full max-w-xs object-contain md:max-w-sm"
              priority
            />
          </div>
        </div>
      </section>

      {/* Пример использования */}
      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted">
            Как это работает
          </p>
          <h2 className="max-w-xl text-2xl font-semibold tracking-tight md:text-3xl">
            Вы приходите в кофейню — мы даём аргументы
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-border p-6">
              <span className="text-sm font-medium text-accent">01</span>
              <p className="mt-3 font-medium">Анализируем локацию</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Смотрим, кто живёт и работает рядом, какой контент потребляют жители района.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <span className="text-sm font-medium text-accent">02</span>
              <p className="mt-3 font-medium">Подбираем креаторов</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Находим 5–10 инфлюенсеров с аудиторией в радиусе 2 км, чья аудитория совпадает с ЦА кофейни.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <span className="text-sm font-medium text-accent">03</span>
              <p className="mt-3 font-medium">Готовим предложение</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                «Вот три формата коллаборации, вот прогноз охвата и вовлечённости — на основе похожих кейсов».
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Три преимущества */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Что вы получаете
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {benefits.map((item) => (
            <div key={item.title}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA внизу */}
      <section id="contact" className="border-t border-border bg-white">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Готовы найти партнёров с доказательной базой?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Оставьте заявку — покажем платформу на примере вашего бизнеса.
          </p>
          <a
            href="mailto:hello@collabfound.ru"
            className="mt-8 inline-flex items-center rounded-full bg-accent px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Запросить демо
          </a>
        </div>
      </section>

      {/* Подвал */}
      <footer className="mx-auto max-w-5xl px-6 py-8">
        <p className="text-center text-sm text-muted">
          © {new Date().getFullYear()} CollabFound
        </p>
      </footer>
    </div>
  );
}
