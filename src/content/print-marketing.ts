// The /drukarnie landing page: AI agents that run Google and Facebook marketing for print shops.
// Same shape as a practice page. Not listed among the home page services.
// Only true results from real projects in `proof`; no invented numbers or prices.
import type { Localized, PracticePage } from "./types";

export const printMarketing: Localized<PracticePage> = {
  en: {
    eyebrow: "AI agents / Marketing for print shops",
    headline: { text: "AI agents that run your print shop's marketing", accent: "on Google and Facebook." },
    lead: "Print shops win orders from businesses that search for a print job on Google or see an ad on Facebook. Running those campaigns well takes daily work that nobody at the print shop has time for. Our AI agents do it for you: they prepare and update campaigns, write ads and posts, answer enquiries and show you which campaign brought which order. Your team approves the important decisions.",
    heroCta: {
      microCopy: "After the first call you get a plan of stages and the price of the first one.",
      label: "Book a call",
      href: "/book?z=drukarnie-hero",
    },
    facts: [
      { value: "Google + Meta", label: "search campaigns, Facebook and Instagram run in one place" },
      { value: "Every week", label: "a report on how many enquiries came from which campaign" },
      { value: "Your accounts", label: "ad accounts, data and campaigns stay with your company" },
    ],
    problems: {
      title: "Where print shop marketing usually stalls",
      items: [
        "The Google Ads account was set up years ago and nobody has looked at it since.",
        "Facebook posts go out once a month, when someone finds a free moment.",
        "Clicks on \"business card printing\" are expensive, and you don't know which ones turn into orders.",
        "Seasonal peaks (company calendars, Christmas materials, trade fairs) start before the campaign does.",
        "An agency charges a monthly fee but doesn't know the difference between offset and digital print.",
        "Enquiries arrive by email, form and Messenger, and some of them wait days for a quote.",
      ],
    },
    features: {
      title: "What the agents do",
      items: [
        {
          title: "Google Ads campaigns",
          body: "Keywords for each product you print (business cards, flyers, catalogues, packaging, large format), ads, negative keywords and budgets that follow the season.",
        },
        {
          title: "Facebook and Instagram",
          body: "Posts and ads built from your real jobs and photos from the print floor, plus campaigns aimed at the businesses you want as clients.",
        },
        {
          title: "Season plan",
          body: "The agent plans campaigns ahead of the busy periods in printing, so ads are live when clients start looking, not after.",
        },
        {
          title: "Pages for campaigns",
          body: "A separate landing page for each product or campaign, written for the person who clicked the ad and connected to your enquiry form.",
        },
        {
          title: "Enquiry handling",
          body: "The agent answers enquiries from the form and Messenger, asks for the print run, format, paper and deadline, and passes a ready-to-quote case to your sales team.",
        },
        {
          title: "Reports you can read",
          body: "Every week: how many enquiries and orders came from which campaign and what one enquiry cost. Connected to your CRM or inbox.",
        },
      ],
    },
    steps: {
      title: "How we start",
      items: [
        {
          title: "We review",
          body: "We go through your ad accounts, your offer and the products with the best margin. You get a plan of stages with the price of the first one.",
        },
        {
          title: "We set things up",
          body: "Ad accounts in your company's name, conversion tracking, the Meta pixel and the connection to your inbox or CRM. Without this nobody knows what works.",
        },
        {
          title: "We launch",
          body: "The agents run the first campaigns. A person on your side approves new ads and budget changes before they go live.",
        },
        {
          title: "We improve every week",
          body: "The agents move budget to what brings enquiries, switch off what doesn't and add campaigns for the next season.",
        },
      ],
    },
    sections: [
      {
        title: "What you get and what you own",
        body: "Campaigns on Google, Facebook and Instagram run by AI agents, landing pages for them and a weekly report. Ad accounts, pages and data are set up in your company's name, so they stay with you whatever happens.",
      },
      {
        title: "Who controls the budget",
        body: "You set the monthly ad budget and its limits. The agents work inside them, and every new ad and larger budget change waits for approval by a person on your side.",
      },
      {
        title: "Who this is for",
        body: "Digital, offset, large format and packaging print shops that want more enquiries from businesses and have someone to quote them. You don't need a marketing team. It is enough to know which products you want to sell more of.",
      },
      {
        title: "When we are not a good fit",
        body: "If your capacity is booked for months ahead, more enquiries will not help. If nobody at the print shop can answer quotes, ads will only generate frustration. We will say so on the first call.",
      },
    ],
    proof: {
      title: "What we have already built with AI agents",
      items: [
        {
          kind: "Strategy and creative agency",
          title: "Client memory for an agency",
          body: "Everything the agency knows about a client in one card. The Planner drafts next month's plan with the memory of past campaigns, and the Checker reviews every piece before it goes out.",
          metric: { value: "Full history", label: "of the client relationship behind every campaign" },
        },
        {
          kind: "Engineering contractor",
          title: "AI agent that finds new clients",
          body: "The agent searches the web and suggests companies that may be interested in the client's offer, with a simple panel for the sales team.",
          metric: { value: "Relevant leads", label: "and a more effective sales team, in the client's words" },
        },
      ],
    },
    faq: {
      title: "Questions we hear most often",
      items: [
        {
          q: "How much does it cost?",
          a: "It depends on the number of products and channels. After the first call you get a plan of stages and know the price of the first one before we start. The ad budget for Google and Meta is separate and you decide on it.",
        },
        {
          q: "Will the AI spend our money on its own?",
          a: "No. The agents work within the budget and limits you set. New ads and larger budget changes are approved by a person on your side.",
        },
        {
          q: "We already have a Google Ads account or an agency. Do we start from scratch?",
          a: "No. We start with a review of what you have. We keep what works and fix the rest.",
        },
        {
          q: "How do the agents know our offer?",
          a: "From your price list, product catalogue and photos of past jobs. In the first stage we go through them together and agree what to promote.",
        },
        {
          q: "What if we stop working together?",
          a: "Ad accounts, pages and data are in your company's name. Campaigns keep running and you can hand them over to anyone.",
        },
      ],
    },
    cta: {
      microCopy: "You know the price of each stage before we start it.",
      label: "Book a call about marketing for your print shop",
      href: "/book?z=drukarnie-sekcja",
    },
  },
  pl: {
    eyebrow: "Agenci AI / Marketing dla drukarni",
    headline: { text: "Agenci AI, którzy prowadzą marketing Twojej drukarni", accent: "w Google i na Facebooku." },
    lead: "Drukarnie zdobywają zlecenia od firm, które szukają druku w Google albo widzą reklamę na Facebooku. Dobre prowadzenie tych kampanii to codzienna praca, na którą w drukarni nikt nie ma czasu. Nasi agenci AI robią ją za Ciebie: przygotowują i aktualizują kampanie, piszą reklamy i posty, odpowiadają na zapytania i pokazują, która kampania przyniosła które zlecenie. Ważne decyzje zatwierdza Twój zespół.",
    heroCta: {
      microCopy: "Po pierwszej rozmowie dostajesz plan etapów z ceną pierwszego z nich.",
      label: "Umów rozmowę",
      href: "/book?z=drukarnie-hero",
    },
    facts: [
      { value: "Google + Meta", label: "kampanie w wyszukiwarce, na Facebooku i Instagramie w jednym miejscu" },
      { value: "Co tydzień", label: "raport, ile zapytań przyszło z której kampanii" },
      { value: "Twoje konta", label: "konta reklamowe, dane i kampanie zostają w Twojej firmie" },
    ],
    problems: {
      title: "Gdzie zwykle stoi marketing drukarni",
      items: [
        "Konto Google Ads ktoś założył kilka lat temu i od tamtej pory nikt do niego nie zaglądał.",
        "Posty na Facebooku wychodzą raz w miesiącu, kiedy ktoś znajdzie wolną chwilę.",
        "Kliknięcia na „druk wizytówek” są drogie, a nie wiesz, które z nich kończą się zleceniem.",
        "Sezon (kalendarze firmowe, materiały świąteczne, targi) zaczyna się wcześniej niż kampania.",
        "Agencja bierze miesięczny abonament, ale nie odróżnia offsetu od druku cyfrowego.",
        "Zapytania przychodzą mailem, z formularza i przez Messengera, a część z nich czeka na wycenę kilka dni.",
      ],
    },
    features: {
      title: "Co robią agenci",
      items: [
        {
          title: "Kampanie w Google Ads",
          body: "Słowa kluczowe dla każdego produktu, który drukujesz (wizytówki, ulotki, katalogi, opakowania, wielki format), reklamy, wykluczenia i budżety dopasowane do sezonu.",
        },
        {
          title: "Facebook i Instagram",
          body: "Posty i reklamy z Twoich prawdziwych realizacji i zdjęć z hali, a do tego kampanie skierowane do firm, które chcesz mieć jako klientów.",
        },
        {
          title: "Plan sezonu",
          body: "Agent planuje kampanie przed gorącymi okresami w poligrafii, żeby reklamy działały wtedy, gdy klienci zaczynają szukać, a nie po fakcie.",
        },
        {
          title: "Strony pod kampanie",
          body: "Osobna strona dla każdego produktu albo kampanii, napisana dla osoby, która kliknęła reklamę, i połączona z Twoim formularzem zapytań.",
        },
        {
          title: "Obsługa zapytań",
          body: "Agent odpowiada na zapytania z formularza i Messengera, dopytuje o nakład, format, papier i termin, a handlowcowi przekazuje sprawę gotową do wyceny.",
        },
        {
          title: "Raporty, które da się przeczytać",
          body: "Co tydzień: ile zapytań i zleceń przyszło z której kampanii i ile kosztowało jedno zapytanie. Połączone z Twoim CRM albo skrzynką.",
        },
      ],
    },
    steps: {
      title: "Jak zaczynamy",
      items: [
        {
          title: "Przeglądamy",
          body: "Przechodzimy przez Twoje konta reklamowe, ofertę i produkty z najlepszą marżą. Dostajesz plan etapów z ceną pierwszego.",
        },
        {
          title: "Konfigurujemy",
          body: "Konta reklamowe na Twoją firmę, pomiar konwersji, piksel Meta i połączenie ze skrzynką albo CRM. Bez tego nikt nie wie, co działa.",
        },
        {
          title: "Uruchamiamy",
          body: "Agenci prowadzą pierwsze kampanie. Osoba po Twojej stronie zatwierdza nowe reklamy i zmiany budżetu, zanim wejdą w życie.",
        },
        {
          title: "Poprawiamy co tydzień",
          body: "Agenci przesuwają budżet tam, skąd przychodzą zapytania, wyłączają to, co nie działa, i dokładają kampanie na kolejny sezon.",
        },
      ],
    },
    sections: [
      {
        title: "Co dostajesz i co należy do Ciebie",
        body: "Kampanie w Google, na Facebooku i Instagramie prowadzone przez agentów AI, strony pod te kampanie i cotygodniowy raport. Konta reklamowe, strony i dane zakładamy na Twoją firmę, więc zostają u Ciebie bez względu na wszystko.",
      },
      {
        title: "Kto kontroluje budżet",
        body: "Ty ustalasz miesięczny budżet reklamowy i jego limity. Agenci działają w tych granicach, a każda nowa reklama i większa zmiana budżetu czeka na zatwierdzenie przez osobę po Twojej stronie.",
      },
      {
        title: "Dla kogo to jest",
        body: "Dla drukarni cyfrowych, offsetowych, wielkoformatowych i opakowań, które chcą więcej zapytań od firm i mają kto je wyceniać. Nie potrzebujesz działu marketingu. Wystarczy, że wiesz, których produktów chcesz sprzedawać więcej.",
      },
      {
        title: "Kiedy nie jesteśmy dobrym wyborem",
        body: "Jeśli moce produkcyjne masz zajęte na miesiące do przodu, więcej zapytań nie pomoże. Jeśli w drukarni nie ma kto odpowiadać na wyceny, reklamy przyniosą tylko frustrację. Powiemy to wprost na pierwszej rozmowie.",
      },
    ],
    proof: {
      title: "Co już zbudowaliśmy z agentami AI",
      items: [
        {
          kind: "Agencja strategiczno-kreatywna",
          title: "Pamięć klienta dla agencji",
          body: "Wszystko, co agencja wie o kliencie, w jednej karcie. Planer układa plan na kolejny miesiąc z pamięcią poprzednich kampanii, a Weryfikator sprawdza każdy materiał przed wysyłką.",
          metric: { value: "Cała historia", label: "współpracy z klientem przy każdej kampanii" },
        },
        {
          kind: "Firma wykonawstwa inżynieryjnego",
          title: "Agent AI do pozyskiwania klientów",
          body: "Agent przeszukuje sieć i podsuwa handlowcom firmy, które mogą być zainteresowane ofertą klienta. Do tego prosty panel dla działu sprzedaży.",
          metric: { value: "Trafne leady", label: "i wyższa efektywność działu handlowego, według klienta" },
        },
      ],
    },
    faq: {
      title: "Najczęstsze pytania",
      items: [
        {
          q: "Ile to kosztuje?",
          a: "To zależy od liczby produktów i kanałów. Po pierwszej rozmowie dostajesz plan etapów i znasz cenę pierwszego, zanim zaczniemy. Budżet reklamowy w Google i Meta jest osobny i o nim decydujesz Ty.",
        },
        {
          q: "Czy AI samo wyda nasze pieniądze?",
          a: "Nie. Agenci działają w budżecie i limitach, które ustalisz. Nowe reklamy i większe zmiany budżetu zatwierdza osoba po Twojej stronie.",
        },
        {
          q: "Mamy już konto Google Ads albo agencję. Zaczynamy od zera?",
          a: "Nie. Zaczynamy od przeglądu tego, co masz. To, co działa, zostawiamy, resztę poprawiamy.",
        },
        {
          q: "Skąd agenci znają naszą ofertę?",
          a: "Z Twojego cennika, katalogu produktów i zdjęć realizacji. W pierwszym etapie przechodzimy przez nie razem i ustalamy, co promować.",
        },
        {
          q: "Co, jeśli przestaniemy współpracować?",
          a: "Konta reklamowe, strony i dane są na Twoją firmę. Kampanie działają dalej i możesz je przekazać komukolwiek.",
        },
      ],
    },
    cta: {
      microCopy: "Cenę każdego etapu znasz, zanim go zaczniemy.",
      label: "Umów rozmowę o marketingu drukarni",
      href: "/book?z=drukarnie-sekcja",
    },
  },
};
