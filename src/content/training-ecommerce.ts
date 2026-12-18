// The /ai-training-ecommerce landing page: AI training for online stores.
// Same shape as a practice page. Not linked from the nav; used for campaigns.
// Photos are AI-generated illustrations (Magnific), not photos of real clients.
// No prices, durations or results until Szymon confirms them.
import type { Localized, PracticePage } from "./types";

export const trainingEcommerce: Localized<PracticePage> = {
  en: {
    eyebrow: "Training / AI for e-commerce",
    headline: { text: "AI training for e-commerce teams.", accent: "Practice on your own store." },
    lead: "Practical workshops for online store teams. Product descriptions, campaigns, customer service and sales data: everything is practised on your products and your processes, not on generic examples. After the training your team works with AI every day, by the same rules.",
    heroCta: { microCopy: "We will tailor the programme to your store.", label: "Book a free call", href: "/book?z=training-ecommerce-hero" },
    heroImage: {
      src: "/assets/training/ecommerce-hero.jpg",
      alt: "An e-commerce team with laptops during an AI workshop led by a trainer",
    },
    facts: [
      { value: "Your data", label: "exercises on your products, descriptions and customer questions" },
      { value: "6 modules", label: "from product descriptions to sales analysis, picked for your team" },
      { value: "A plan", label: "a list of processes worth automating next, after the training" },
    ],
    problems: {
      title: "Sound familiar?",
      items: [
        "Hundreds of products are waiting for descriptions, and writing them takes weeks.",
        "Customer service answers the same questions about delivery and returns every day.",
        "Every campaign waits for a graphic designer and a copywriter.",
        "Each marketplace needs its own descriptions, and someone rewrites them by hand.",
        "Sales reports are built in Excel, and nobody has time to read them.",
        "People use ChatGPT, but each in their own way, and customer data ends up in free tools.",
      ],
    },
    features: {
      title: "What we teach",
      items: [
        {
          title: "Product descriptions and SEO",
          body: "Descriptions, titles and meta tags in your brand's voice, written in batches from your product feed and checked before they go live.",
        },
        {
          title: "Campaign content and visuals",
          body: "Ad variants, newsletters, social posts and lifestyle images made from a product packshot, in hours instead of days.",
        },
        {
          title: "Customer service with AI",
          body: "Reply templates and an assistant for email and chat that knows your delivery, returns and complaints rules.",
        },
        {
          title: "Marketplaces and new markets",
          body: "Listings adapted to Allegro, Amazon and other marketplaces, and translations with quality checks for selling abroad.",
        },
        {
          title: "Sales data analysis",
          body: "Questions about margin, stock rotation, baskets and customer reviews answered in plain language, without building reports by hand.",
        },
        {
          title: "Safe rules for working with AI",
          body: "Which data can go into which tool, how to choose between ChatGPT, Claude and Gemini, and a simple AI policy for the whole company.",
        },
      ],
    },
    gallery: [
      {
        src: "/assets/training/ecommerce-workshop.jpg",
        alt: "Two people working together on a laptop during a training session",
        caption: "Workshops in small groups, at the computer, not in front of slides.",
      },
      {
        src: "/assets/training/ecommerce-products.jpg",
        alt: "Hands on a laptop next to shipping boxes and printed product sheets",
        caption: "Exercises on your own products, descriptions and offers.",
      },
      {
        src: "/assets/training/ecommerce-warehouse.jpg",
        alt: "A woman with a tablet between warehouse shelves full of parcels",
        caption: "For the whole team: marketing, content, customer service and logistics.",
      },
    ],
    steps: {
      title: "How the training works",
      items: [
        {
          title: "Call and diagnosis",
          body: "We learn how your store works, who will take part and which tasks take the most time.",
        },
        {
          title: "Programme for your store",
          body: "We pick the modules and prepare exercises on your products, descriptions and customer questions.",
        },
        {
          title: "Hands-on workshops",
          body: "Participants work on their own tasks with AI tools. Every exercise ends with something ready to use.",
        },
        {
          title: "Plan for what comes next",
          body: "You get a set of prompts and templates for your team and a list of processes worth automating.",
        },
      ],
    },
    sections: [
      {
        title: "Who it is for",
        body: "Online store owners and their teams: marketing, content, customer service and operations. It works for stores on Shopify, WooCommerce, PrestaShop, Shoper or IdoSell, and for sellers on marketplaces. No technical knowledge is needed.",
      },
      {
        title: "What stays with you after the training",
        body: "A library of prompts and templates written for your store, shared rules for working with AI, and a list of next steps. If a process is worth automating fully, we can build it with you. That is our everyday work at Booster.",
      },
    ],
    faq: {
      title: "Questions",
      items: [
        {
          q: "Do participants need to know AI already?",
          a: "No. We start from the basics and quickly move on to the team's own tasks. People who already use AI learn to do it faster and more safely.",
        },
        {
          q: "Which tools do you teach?",
          a: "ChatGPT, Claude and Gemini, plus the AI features in the tools your store already uses. We choose them for your tasks, not the other way round.",
        },
        {
          q: "Is our data safe?",
          a: "Yes. We show which data can go into which tool and work on business accounts or anonymised examples. Customer data never goes into free tools.",
        },
        {
          q: "How much does it cost?",
          a: "It depends on the number of people and the modules. You get a fixed price after a short call, before the training starts.",
        },
      ],
    },
    cta: { microCopy: "Want your team to work with AI every day?", label: "Book a free call", href: "/book?z=training-ecommerce" },
  },
  pl: {
    eyebrow: "Szkolenia / AI dla e-commerce",
    headline: { text: "Szkolenia AI dla zespołów e-commerce.", accent: "Ćwiczymy na Twoim sklepie." },
    lead: "Praktyczne warsztaty dla zespołów sklepów internetowych. Opisy produktów, kampanie, obsługa klienta i dane sprzedażowe: wszystko ćwiczymy na Twoich produktach i procesach, a nie na ogólnych przykładach. Po szkoleniu zespół pracuje z AI na co dzień i według tych samych zasad.",
    heroCta: { microCopy: "Dopasujemy program do Twojego sklepu.", label: "Umów bezpłatną rozmowę", href: "/book?z=szkolenia-ecommerce-hero" },
    heroImage: {
      src: "/assets/training/ecommerce-hero.jpg",
      alt: "Zespół e-commerce z laptopami podczas warsztatu z AI prowadzonego przez trenera",
    },
    facts: [
      { value: "Twoje dane", label: "ćwiczenia na Twoich produktach, opisach i pytaniach klientów" },
      { value: "6 modułów", label: "od opisów produktów po analizę sprzedaży, dobranych do zespołu" },
      { value: "Plan", label: "lista procesów, które warto zautomatyzować po szkoleniu" },
    ],
    problems: {
      title: "Poznajesz to?",
      items: [
        "Setki produktów czekają na opisy, a ich pisanie trwa tygodniami.",
        "Obsługa klienta codziennie odpowiada na te same pytania o dostawę i zwroty.",
        "Każda kampania czeka na grafika i copywritera.",
        "Każdy marketplace potrzebuje własnych opisów i ktoś przepisuje je ręcznie.",
        "Raporty sprzedaży powstają w Excelu i nikt nie ma czasu ich czytać.",
        "Ludzie używają ChatGPT, ale każdy po swojemu, a dane klientów trafiają do darmowych narzędzi.",
      ],
    },
    features: {
      title: "Czego uczymy",
      items: [
        {
          title: "Opisy produktów i SEO",
          body: "Opisy, tytuły i meta tagi w tonie Twojej marki, tworzone hurtowo z feedu produktowego i sprawdzane przed publikacją.",
        },
        {
          title: "Treści i grafiki do kampanii",
          body: "Warianty reklam, newslettery, posty i zdjęcia lifestyle'owe z packshotu produktu, w kilka godzin zamiast kilku dni.",
        },
        {
          title: "Obsługa klienta z AI",
          body: "Szablony odpowiedzi i asystent do maili i czatu, który zna Twoje zasady dostaw, zwrotów i reklamacji.",
        },
        {
          title: "Marketplace'y i nowe rynki",
          body: "Oferty dopasowane do Allegro, Amazona i innych marketplace'ów oraz tłumaczenia z kontrolą jakości przy sprzedaży za granicę.",
        },
        {
          title: "Analiza danych sprzedażowych",
          body: "Pytania o marżę, rotację, koszyk i opinie klientów zadawane zwykłym językiem, bez ręcznego składania raportów.",
        },
        {
          title: "Bezpieczne zasady pracy z AI",
          body: "Jakie dane można wkleić do jakiego narzędzia, jak wybrać między ChatGPT, Claude i Gemini oraz prosta polityka AI dla całej firmy.",
        },
      ],
    },
    gallery: [
      {
        src: "/assets/training/ecommerce-workshop.jpg",
        alt: "Dwie osoby pracujące razem przy laptopie podczas szkolenia",
        caption: "Warsztaty w małych grupach, przy komputerze, a nie przed slajdami.",
      },
      {
        src: "/assets/training/ecommerce-products.jpg",
        alt: "Dłonie na laptopie obok kartonów wysyłkowych i wydrukowanych kart produktów",
        caption: "Ćwiczenia na Twoich produktach, opisach i ofertach.",
      },
      {
        src: "/assets/training/ecommerce-warehouse.jpg",
        alt: "Kobieta z tabletem między regałami magazynu pełnymi paczek",
        caption: "Dla całego zespołu: marketingu, contentu, obsługi klienta i logistyki.",
      },
    ],
    steps: {
      title: "Jak wygląda szkolenie",
      items: [
        {
          title: "Rozmowa i diagnoza",
          body: "Poznajemy Twój sklep, osoby, które wezmą udział, i zadania, które zabierają najwięcej czasu.",
        },
        {
          title: "Program pod Twój sklep",
          body: "Wybieramy moduły i przygotowujemy ćwiczenia na Twoich produktach, opisach i pytaniach klientów.",
        },
        {
          title: "Warsztaty w praktyce",
          body: "Uczestnicy pracują z narzędziami AI na własnych zadaniach. Każde ćwiczenie kończy się czymś gotowym do użycia.",
        },
        {
          title: "Plan na dalej",
          body: "Dostajesz zestaw promptów i szablonów dla zespołu oraz listę procesów, które warto zautomatyzować.",
        },
      ],
    },
    sections: [
      {
        title: "Dla kogo",
        body: "Dla właścicieli sklepów internetowych i ich zespołów: marketingu, contentu, obsługi klienta i operacji. Sprawdzi się w sklepach na Shopify, WooCommerce, PrestaShop, Shoper czy IdoSell oraz u sprzedawców na marketplace'ach. Wiedza techniczna nie jest potrzebna.",
      },
      {
        title: "Co zostaje po szkoleniu",
        body: "Biblioteka promptów i szablonów napisanych pod Twój sklep, wspólne zasady pracy z AI i lista kolejnych kroków. Jeśli jakiś proces warto zautomatyzować w całości, możemy go zbudować razem z Tobą. To nasza codzienna praca w Booster.",
      },
    ],
    faq: {
      title: "Pytania",
      items: [
        {
          q: "Czy uczestnicy muszą znać AI?",
          a: "Nie. Zaczynamy od podstaw i szybko przechodzimy do zadań zespołu. Osoby, które już używają AI, uczą się robić to szybciej i bezpieczniej.",
        },
        {
          q: "Jakich narzędzi uczycie?",
          a: "ChatGPT, Claude i Gemini oraz funkcji AI w narzędziach, których Twój sklep już używa. Dobieramy je do zadań, a nie odwrotnie.",
        },
        {
          q: "Czy nasze dane są bezpieczne?",
          a: "Tak. Pokazujemy, jakie dane mogą trafić do jakiego narzędzia, i pracujemy na kontach firmowych albo zanonimizowanych przykładach. Dane klientów nie trafiają do darmowych narzędzi.",
        },
        {
          q: "Ile to kosztuje?",
          a: "To zależy od liczby osób i wybranych modułów. Stałą cenę podajemy po krótkiej rozmowie, przed rozpoczęciem szkolenia.",
        },
      ],
    },
    cta: { microCopy: "Chcesz, żeby Twój zespół pracował z AI na co dzień?", label: "Umów bezpłatną rozmowę", href: "/book?z=szkolenia-ecommerce" },
  },
};
