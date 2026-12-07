# Южлитографметалл (ULM) — Корпоративный сайт

[🇬🇧 English](./README.md) · 🇷🇺 Русский

B2B-сайт компании **ТОВ «Южлитографметалл» (ULM)** — производителя металлической
упаковки. Презентует компанию и продукцию, помогает получать заявки от
корпоративных клиентов.

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Styled Components](https://img.shields.io/badge/Styled--Components-6-DB7093?logo=styled-components&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-v6-CA4245?logo=react-router&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-UA%20%2F%20EN-26A69A?logo=i18next&logoColor=white)
![Formik](https://img.shields.io/badge/Formik-2-2563EB)
![Yup](https://img.shields.io/badge/Yup-1-4B5563)
![EmailJS](https://img.shields.io/badge/EmailJS-no%20backend-FF7F00)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-3-F7B93E?logo=prettier&logoColor=black)

</p>

<p align="center">
  <a href="https://maershaa.github.io/ULM/"><b>🚀 Live Demo</b></a>
</p>

**Целевая аудитория:** производители консервной продукции, пищевые предприятия,
корпоративные и оптовые заказчики.

**Задачи сайта:** презентация компании, демонстрация продукции, приём заявок
через форму обратной связи, повышение доверия клиентов, мультиязычность (UA/EN).

## Стиль оформления

**Industrial Modern** — современный промышленный минимализм. Визуальные
ассоциации: металл, надёжность, производство, точность, европейский B2B.

- Шрифты: **Lora**, **Manrope** (Google Fonts)
- Иконки: `react-icons`
- Подход к вёрстке: mobile-first

Breakpoints (px):

```js
mobile: 375;
mobileLg: 450;
tablet: 625;
tabletLg: 768;
desktop: 1000;
desktopLg: 1280;
wide: 1800;
```

## Технологии

**Frontend**

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — сборка и dev-сервер
- [React Router v6](https://reactrouter.com/) — маршрутизация
- [Styled Components](https://styled-components.com/) — стилизация (отдельный
  `.styled.ts` файл на компонент)
- [i18next](https://www.i18next.com/) / react-i18next — интернационализация
  (UA/EN), переводы в `public/locales`
- [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup) — формы
  и валидация
- [React Toastify](https://fkhadra.github.io/react-toastify/) — уведомления
- [React Responsive](https://github.com/yocontra/react-responsive) — адаптивная
  логика
- [EmailJS](https://www.emailjs.com/) — отправка писем с формы обратной связи
  прямо из браузера, без собственного backend

**Качество кода**

- ESLint + Prettier
- Husky + lint-staged — проверки перед коммитом

**Принципы кода**

- Функциональные компоненты и hooks, lazy loading страниц
- Alias `@` для импортов
- Каждый компонент отвечает за одну задачу
- Экспорт компонентов через `index.ts`
- Accessibility: `aria-label`, семантический HTML, навигация с клавиатуры

## Структура проекта

```
src/
├── api/                   # Работа с внешними сервисами
├── assets/                # Изображения, глобальные стили
├── components/
│   ├── common/            # Составные блоки (форма, шапка, подвал)
│   ├── layout/            # SharedLayout
│   └── ui/                # Атомарные UI-компоненты
├── constants/             # Константы проекта
├── context/               # React Context (тема оформления)
├── features/              # Функциональные блоки по разделам
│   ├── contacts/
│   ├── home/
│   └── products/
├── hooks/                 # Кастомные хуки
├── pages/                 # Страницы (роуты)
├── types/                 # Общие TypeScript-типы
├── App.tsx
├── i18n.ts
└── main.tsx
```

## Страницы

| Страница          | Роут              | Содержание                                                                              |
| ----------------- | ----------------- | --------------------------------------------------------------------------------------- |
| HomePage          | `/`               | Hero, О нас, Превью продукции, Преимущества (модалка карточек на экранах ≥ 768 px), CTA |
| ProductsPage      | `/products`       | Каталог продукции                                                                       |
| ContactsPage      | `/contacts`       | Контакты, форма обратной связи, карта                                                   |
| PrivacyPolicyPage | `/privacy-policy` | Политика конфиденциальности (текст из `legal.json`)                                     |
| ErrorPage         | `*`               | Страница 404                                                                            |

## Реализованный функционал

- Мультиязычный интерфейс (UA/EN) через i18next; выбранный язык хранится в
  `localStorage`, язык по умолчанию — украинский
- Переключение темы (светлая/тёмная) — `ThemeContext`/`ThemeProvider`, атрибут
  `data-theme` на `<html>`, выбор сохраняется в `localStorage`; по умолчанию
  включена тёмная тема
- Форма обратной связи: валидация (Yup), honeypot-защита от спам-ботов, отправка
  писем через EmailJS напрямую из браузера (без backend)
- Полностью адаптивная вёрстка (mobile-first)
- Lazy loading страниц
- Страница политики конфиденциальности

## Запуск проекта

**Требования:** Node.js 20.19+ (разработка велась на Node 24) и npm.

### Установка зависимостей

```bash
npm install
```

### Переменные окружения

Скопируйте `.env.example` в `.env` и заполните реальными значениями:

```bash
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

Ключи берутся в личном кабинете [emailjs.com](https://www.emailjs.com/) → Email
Services / Email Templates / Account → General.

⚠️ Значения `VITE_*` «запекаются» в сборку на этапе `npm run build` — перед
продакшен-сборкой убедитесь, что в `.env` стоят боевые ключи. Эти значения
попадают в публичный JavaScript, поэтому в кабинете EmailJS ограничьте публичный
ключ списком разрешённых доменов.

### Команды

```bash
npm run dev       # разработка
npm run build     # продакшен-сборка → dist/
npm run preview   # локальный просмотр сборки
npm run lint      # линтинг
npm run format    # форматирование ./src через Prettier
```

## Деплой

Сайт собирается в статические файлы (`dist/`) — подходит для любого хостинга без
Node.js, включая обычный shared-хостинг с cPanel.

**Сейчас:** автодеплой на GitHub Pages из ветки `main` (сайт работает из
подпапки `/ULM/`, она задаётся через `base` в `vite.config.ts`).

**Планируется:** перенос на собственный домен `ulm.com.ua` (cPanel /
ProHosting). При работе из корня домена нужно поставить `base: '/'` в
`vite.config.ts` и добавить правило SPA-fallback (`.htaccess`), чтобы прямые
ссылки вроде `/products` открывались.

Корпоративная почта (`info@ulm.com.ua`) работает через cPanel и подключена как
SMTP-сервис в EmailJS для приёма заявок с формы.

## Юридическая информация

Текст политики конфиденциальности хранится в переводах (`legal.json`, UA/EN) и
выводится на `/privacy-policy`. Актуальность текста нужно перепроверять при
каждом изменении стека или добавлении сторонних сервисов (сейчас: EmailJS для
отправки формы; `localStorage` для языка и темы).
