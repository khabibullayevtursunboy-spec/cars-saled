import { useMemo, useState } from "react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { CARS } from "@/data/cars";

function formatPrice(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

const FILTERS = [
  { value: "all", label: "Barchasi" },
  { value: "2026", label: "2026" },
  { value: "2024", label: "2024" },
];

export function App() {
  const [filter, setFilter] = useState("all");
  const cars = useMemo(
    () => (filter === "all" ? CARS : CARS.filter((c) => String(c.year) === filter)),
    [filter]
  );

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0c0f]/70 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
          <a href="#home" className="flex items-baseline gap-2">
            <span className="font-display text-[28px] leading-none tracking-wide text-[#f5f1e8]">
              KHABIBULLAYEV
            </span>
            <span className="hidden text-[11px] font-semibold tracking-[0.28em] text-[#d7b06a] sm:inline">
              MASHINA DOKONI
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-[13px] font-medium text-[#d6d1c7] md:flex">
            <a className="transition hover:text-white" href="#cars">Mashinalar</a>
            <a className="transition hover:text-white" href="#why">Nega biz</a>
            <a className="transition hover:text-white" href="#contact">Aloqa</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="tel:+998901234567">
              <GlassButton material="tinted" className="bg-[#d7b06a] text-[#111217]" size="md">
                Qo&apos;ng&apos;iroq
              </GlassButton>
            </a>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img
              src={CARS[0].image}
              alt=""
              className="h-full w-full object-cover opacity-35 scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c0f] via-[#0b0c0f]/85 to-[#0b0c0f]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0f] via-transparent to-[#0b0c0f]/30" />
          </div>

          <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-[1280px] grid-cols-1 items-end gap-10 px-5 pb-14 pt-16 md:px-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:pb-20 lg:pt-10">
            <div className="max-w-[760px]">
              <p className="reveal inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.32em] text-[#d7b06a]">
                <span className="inline-block h-px w-8 bg-[#d7b06a]" />
                PREMIUM AVTO SALON
              </p>
              <h1 className="reveal reveal-d1 font-display mt-5 text-[56px] leading-[0.9] text-[#f5f1e8] sm:text-[78px] lg:text-[104px]">
                SIFAT.
                <br />
                <span className="text-[#d7b06a]">ISHONCH.</span>
                <br />
                TEZKOR SAVDO.
              </h1>
              <p className="reveal reveal-d2 mt-6 max-w-[540px] text-[16px] leading-7 text-[#cfc8bc] sm:text-[18px]">
                KHABIBULLAYEV MASHINA DOKONI — tanlangan avtomobillar, ochiq narx va
                qulay aloqa. O&apos;zingizga mos mashinani toping.
              </p>
              <div className="reveal reveal-d3 mt-8 flex flex-wrap items-center gap-3">
                <a href="#cars">
                  <GlassButton material="tinted" className="bg-[#d7b06a] text-[#111217]" size="lg">
                    Mashinalarni ko&apos;rish
                  </GlassButton>
                </a>
                <a href="#contact">
                  <GlassButton size="lg" className="text-white">
                    Bog&apos;lanish
                  </GlassButton>
                </a>
              </div>

              <div className="reveal reveal-d4 mt-12 flex flex-wrap gap-10 border-t border-white/10 pt-6">
                <div>
                  <div className="font-display text-[34px] leading-none text-[#f5f1e8]">100%</div>
                  <div className="mt-2 text-[12px] tracking-[0.16em] text-[#b8b2a7] uppercase">Halol kelishuv</div>
                </div>
                <div>
                  <div className="font-display text-[34px] leading-none text-[#f5f1e8]">1 KUN</div>
                  <div className="mt-2 text-[12px] tracking-[0.16em] text-[#b8b2a7] uppercase">Tez rasmiylashtirish</div>
                </div>
                <div>
                  <div className="font-display text-[34px] leading-none text-[#f5f1e8]">24/7</div>
                  <div className="mt-2 text-[12px] tracking-[0.16em] text-[#b8b2a7] uppercase">Aloqa</div>
                </div>
              </div>
            </div>

            <div className="reveal reveal-d3 relative hidden lg:block">
              <div className="absolute -inset-6 -z-10 rounded-[36px] bg-[#d7b06a]/10 blur-2xl" />
              <GlassCard className="overflow-hidden rounded-[28px] p-3">
                <img
                  src={CARS[0].image}
                  alt={CARS[0].name}
                  className="h-[420px] w-full rounded-[20px] object-cover"
                />
                <div className="flex items-end justify-between gap-4 px-2 pb-2 pt-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#d7b06a] uppercase">Tanlangan taklif</p>
                    <p className="font-display mt-1 text-[30px] leading-none text-[#f5f1e8]">{CARS[0].name}</p>
                  </div>
                  <p className="text-[15px] font-semibold text-[#f5f1e8]">{formatPrice(CARS[0].price)} <span className="text-[#b8b2a7]">so'm</span></p>
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        <section id="cars" className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.28em] text-[#d7b06a] uppercase">Katalog</p>
              <h2 className="font-display mt-3 text-[44px] leading-[0.95] text-[#f5f1e8] sm:text-[58px]">
                Sotuvdagi mashinalar
              </h2>
              <p className="mt-3 max-w-[560px] text-[15px] leading-7 text-[#bdb7ab]">
                Har bir mashina bo&apos;yicha batafsil ma&apos;lumot oling. Narx va holatni joyida ko&apos;rishingiz mumkin.
              </p>
            </div>
            <div className="shrink-0">
              <GlassTabs options={FILTERS} value={filter} onValueChange={setFilter} aria-label="Yil bo'yicha filter" />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {cars.map((car, i) => (
              <article
                key={car.id}
                className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#14161c]/70 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#d7b06a]/35"
                style={{ animation: `rise .7s cubic-bezier(.2,.8,.2,1) ${i * 0.08}s both` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0f1116]">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0f]/70 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4">
                    <span className="inline-flex items-center rounded-full border border-[#d7b06a]/40 bg-[#0b0c0f]/55 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#f0d79a] backdrop-blur">
                      {car.tag.toUpperCase()}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <p className="text-[12px] tracking-[0.18em] text-[#e6dfd2]/80 uppercase">{car.company}</p>
                  </div>
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[38px] leading-none text-[#f5f1e8]">{car.name}</h3>
                      <p className="mt-2 text-[13px] text-[#b8b2a7]">{car.country} • {car.year}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-[30px] leading-none text-[#d7b06a]">{formatPrice(car.price)}</p>
                      <p className="mt-1 text-[11px] tracking-[0.14em] text-[#a9a397] uppercase">so'm</p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                    {car.specs.map((s) => (
                      <div key={s.label}>
                        <p className="text-[11px] tracking-[0.12em] text-[#8f8a80] uppercase">{s.label}</p>
                        <p className="mt-1 text-[14px] font-medium text-[#ece7dc]">{s.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <a href="#contact" className="inline-flex">
                      <GlassButton material="tinted" className="bg-[#d7b06a] text-[#111217]" size="md">
                        Sotib olish / So&apos;rov
                      </GlassButton>
                    </a>
                    <a href="tel:+998901234567" className="text-[13px] font-semibold text-[#d6d1c7] underline decoration-white/20 underline-offset-4 transition hover:text-white">
                      Qo&apos;ng&apos;iroq qilish
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="why" className="border-y border-white/10 bg-[#101218]/60">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.28em] text-[#d7b06a] uppercase">Nega biz</p>
              <h2 className="font-display mt-3 text-[44px] leading-[0.95] text-[#f5f1e8] sm:text-[56px]">
                Ishonchli tanlov.
                <br />
                Qulay jarayon.
              </h2>
              <p className="mt-4 max-w-[460px] text-[15px] leading-7 text-[#bdb7ab]">
                Maqsadimiz oddiy: sizga mos mashinani shaffof narx va tezkor aloqa bilan topib berish.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { t: "Tanlangan avtomobillar", d: "Har bir mashina savdoga tayyor holda taqdim etiladi." },
                { t: "Ochiq narx", d: "Yashirin to'lovlarsiz, kelishuv aniq va tushunarli." },
                { t: "Tez aloqa", d: "Qo'ng'iroq qiling yoki xabar yozing — tez javob beramiz." },
                { t: "Yordam", d: "Tanlashdan rasmiylashtirishgacha yoningizdamiz." },
              ].map((f, i) => (
                <div key={f.t} className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
                  <div className="font-display text-[22px] text-[#d7b06a]">0{i + 1}</div>
                  <h3 className="mt-3 text-[16px] font-semibold text-[#f2eee6]">{f.t}</h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#b7b1a6]">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_.9fr]">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.28em] text-[#d7b06a] uppercase">Aloqa</p>
              <h2 className="font-display mt-3 text-[44px] leading-[0.95] text-[#f5f1e8] sm:text-[58px]">
                Mashina tanlashda
                <br />
                yordam beramiz
              </h2>
              <p className="mt-4 max-w-[520px] text-[15px] leading-7 text-[#bdb7ab]">
                Qo&apos;ng&apos;iroq qiling yoki Telegram orqali yozing. Mavjud mashinalar, narx va ko&apos;rish vaqti bo&apos;yicha darhol javob beramiz.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="tel:+998901234567">
                  <GlassButton material="tinted" className="bg-[#d7b06a] text-[#111217]" size="lg">
                    +998 90 123 45 67
                  </GlassButton>
                </a>
                <a href="https://t.me/username" target="_blank" rel="noreferrer">
                  <GlassButton size="lg" className="text-white">Telegram</GlassButton>
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-[#8f8a80] uppercase">Manzil</p>
                  <p className="mt-2 text-[14px] leading-6 text-[#e6e1d7]">O&apos;zbekiston<br/>(aniq manzil keyin qo&apos;shiladi)</p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-[#8f8a80] uppercase">Ish vaqti</p>
                  <p className="mt-2 text-[14px] leading-6 text-[#e6e1d7]">Dushanba - Shanba<br/>09:00 - 19:00</p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-[#8f8a80] uppercase">Kompaniya</p>
                  <p className="mt-2 text-[14px] leading-6 text-[#e6e1d7]">KHABIBULLAYEV-AUTO</p>
                </div>
              </div>
            </div>

            <GlassCard className="rounded-[28px] p-6 md:p-8" blur={2} tint={0.78}>
              <p className="text-[12px] font-semibold tracking-[0.22em] text-[#d7b06a] uppercase">Tez so&apos;rov</p>
              <h3 className="font-display mt-3 text-[36px] leading-none text-[#f5f1e8]">Qayta qo&apos;ng&apos;iroq</h3>
              <p className="mt-3 text-[14px] leading-6 text-[#c9c3b8]">
                Ma&apos;lumotlaringizni qoldiring — backend ulangach, so&apos;rovlar avtomatik yuboriladi. Hozircha telefon/Telegram orqali bog&apos;laning.
              </p>
              <form className="mt-6 space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input className="w-full rounded-xl border border-white/12 bg-black/20 px-4 py-3 text-[14px] text-[#f3eee4] outline-none placeholder:text-[#8f8a80] focus:border-[#d7b06a]/60" placeholder="Ismingiz" />
                <input className="w-full rounded-xl border border-white/12 bg-black/20 px-4 py-3 text-[14px] text-[#f3eee4] outline-none placeholder:text-[#8f8a80] focus:border-[#d7b06a]/60" placeholder="Telefon raqam" />
                <input className="w-full rounded-xl border border-white/12 bg-black/20 px-4 py-3 text-[14px] text-[#f3eee4] outline-none placeholder:text-[#8f8a80] focus:border-[#d7b06a]/60" placeholder="Qaysi mashina qiziqtirdi?" />
                <div className="pt-2">
                  <GlassButton material="tinted" className="bg-[#d7b06a] text-[#111217] w-full justify-center" size="lg">
                    So&apos;rov yuborish (demo)
                  </GlassButton>
                </div>
                <p className="text-[12px] text-[#9a9489]">* Demo forma. Backend keyin ulanadi.</p>
              </form>
            </GlassCard>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 md:flex-row md:items-center md:px-8">
          <div>
            <p className="font-display text-[24px] leading-none text-[#f5f1e8]">KHABIBULLAYEV</p>
            <p className="mt-1 text-[12px] tracking-[0.16em] text-[#9f998e] uppercase">Mashina dokoni</p>
          </div>
          <p className="text-[13px] text-[#9f998e]">© {new Date().getFullYear()} KHABIBULLAYEV-AUTO. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </div>
  );
}
