# CyberArena — O'yin klubi sayti

## 1. Sahifalar ro'yxati va Bosh sahifa bo'limlari

**Sahifalar ro'yxati:**

- **Bosh sahifa (`/`)** — o'yin zonalari tariflari va klub afzalliklari.
- **O'yinlar va tariflar (`/tariffs`)** — soatbay narxlar, paketlar va o'yinlar ro'yxati.
- **Bron qilish (`/booking`)** — kompyuter yoki PS5 zonasini band qilish.
- **Aloqa (`/contacts`)** — manzil, ish vaqti va aloqa raqamlari.

**Bosh sahifa bo'limlari:**

1. **Header** — sayt logotipi va bo'limlarga tezkor o'tish menyusi.
2. **O'yin zonalari va tariflar (1-bo'lim)** — zonalar kartochkalari (`ZoneCard`).
3. **Klub afzalliklari (2-bo'lim)** — afzalliklar kartochkalari (`FeatureCard`).
4. **Footer** — mualliflik huquqi va aloqa ma'lumotlari.

---

## 2. Ikki bo'lim uchun aniq promptlar (har biri 3 qismdan iborat)

### 1-bo'lim prompti: «O'yin zonalari va tariflar»

1. **Kontekst:** React va Vite asosidagi o'yin klubi sayti uchun «O'yin zonalari va tariflar» bo'limini yarating.
2. **Struktura va ma'lumotlar:** Zonalar ro'yxatini (`name`, `specs`, `price`, `badge`) massivda saqlang, alohida `ZoneCard` komponenti yarating va ma'lumotlarni `props` orqali uzatib, `.map()` bilan ekranga chiqaring.
3. **Dizayn va moslashuvchanlik:** Qorong'i mavzu, moslashuvchan grid (`grid-cols-1 md:grid-cols-3`), karta ustiga borganda chegara rangi o'zgarishi va yengil ko'tarilish effekti bo'lsin.

### 2-bo'lim prompti: «Klub afzalliklari»

1. **Kontekst:** O'yin klubi Bosh sahifasining ikkinchi bo'limi sifatida «Klub afzalliklari» qismini tuzing.
2. **Struktura va ma'lumotlar:** Afzalliklar ro'yxatini (`icon`, `title`, `description`) massivga oling, alohida `FeatureCard` komponenti yarating va `.map()` hamda `props` yordamida kartochkalarni render qiling.
3. **Dizayn va moslashuvchanlik:** Birinchi bo'lim uslubiga mos qorong'i kartochkalar, ikonka-belgi, sarlavha va qisqa tavsif matni bo'lsin.

---

## 3. Tuzatuvchi prompt

> «Kartochka kodini bo'lim ichida qo'lda takrorlab yozma: har bir karta uchun alohida komponent (`ZoneCard` va `FeatureCard`) ajrat, ma'lumotlarni massivda saqla va `.map()` orqali `props` uzatib render qil.»
