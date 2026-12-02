// Service "second-brain": the card in the home page Services section and the page at /practices/second-brain.
// No invented numbers. Clients stay anonymous.
import type { ServiceEntry } from "../types";

export const secondBrain: ServiceEntry = {
  slug: "second-brain",
  en: {
    card: {
      title: "Company second brain",
      description: "One place where your company's knowledge lives and where people and AI agents find it. We build it and look after it in production, so it stays current.",
      tags: ["Knowledge base", "AI agents", "Search", "Data governance"],
    },
    page: {
      eyebrow: "05 / Company second brain",
      headline: { text: "What your company knows,", accent: "available to everyone who needs it." },
      lead: "Knowledge sits in emails, documents, chats and in the heads of a few people. When they are away, work stops. We build a second brain for your organisation: one knowledge base that people and AI agents can ask, with clear owners and rules. We also run it after launch, because a knowledge base that nobody maintains goes stale in a few months.",
      heroCta: {
        microCopy: "After the first call you get a plan of stages and the price of the first one.",
        label: "Book a call",
        href: "/book?z=second-brain-hero",
      },
      problems: {
        title: "Where it usually goes wrong",
        items: [
          "The answer exists, but nobody knows in which folder, email or chat it is.",
          "A new person needs weeks of asking colleagues before they can work alone.",
          "When an experienced person leaves, their knowledge leaves with them.",
          "Several versions of the same procedure circulate, and no one knows which one is current.",
          "AI agents answer from outdated or incomplete documents, because no one looks after the data.",
          "A wiki was set up once, filled for a month and then abandoned.",
        ],
      },
      features: {
        title: "What the second brain does",
        items: [
          {
            title: "One place for knowledge",
            body: "Documents, procedures, decisions, client history and answers from emails and chats are gathered in one base, with sources you can check.",
          },
          {
            title: "Questions in plain language",
            body: "People ask a question and get an answer with a link to the source document. An AI agent uses the same base, so it works on the same facts as your team.",
          },
          {
            title: "Memory of clients and projects",
            body: "Everything the company knows about a client or a project in one card: history, agreements, decisions and who was involved.",
          },
          {
            title: "Order in the data",
            body: "We remove duplicates, mark what is current and what is outdated, and agree the structure, so search returns useful results.",
          },
          {
            title: "Owners and rules",
            body: "Each area has an owner, and there are clear rules about who can see and change what. Sensitive data stays where it should.",
          },
          {
            title: "Updates in production",
            body: "New knowledge flows in as people work. We monitor quality, fix gaps and retire old content, so the base stays reliable.",
          },
        ],
      },
      steps: {
        title: "How we work",
        items: [
          {
            title: "We map the knowledge",
            body: "We talk to the people who hold the knowledge and list the sources: systems, folders, mailboxes. Together we choose the area to start with.",
          },
          {
            title: "We put it in order",
            body: "We clean the sources, agree the structure and the owners, and decide what goes into the base and what does not.",
          },
          {
            title: "We build and connect",
            body: "We build the base, connect it to your tools and set up search and AI agents on top of it. Your team tests it on real questions.",
          },
          {
            title: "We run it in production",
            body: "We keep the base current, review answer quality, handle access and extend it to the next areas of the company.",
          },
        ],
      },
      sections: [
        {
          title: "What you get and what you own",
          body: "A knowledge base running on your servers or in your cloud, connected to the tools you already use. A panel where your team sees what was added, what was asked and which sources the answers came from. The data and the code stay with you, and the solution is documented, so another team could continue without us.",
        },
        {
          title: "Your data and the AI models",
          body: "Before we start, we agree which data may reach AI models, where it is processed and who has access. We work with Claude, ChatGPT and Gemini, and with open models, including the Polish Bielik, that can run entirely on your servers. Accounts, the repository and keys are set up in your company's name.",
        },
        {
          title: "Who this is for",
          body: "Companies with 50 to 300 people where knowledge is spread across many places and people: agencies, law firms, engineering and construction companies, service businesses. You do not need a ready specification. It is enough to know where people lose the most time looking for information.",
        },
        {
          title: "When we are not a good fit",
          body: "If nobody in the company is willing to own the knowledge in their area, the base will go stale, and we will say so on the first call. If you only want a chatbot over a folder of files, a simpler tool will do and we will tell you which.",
        },
      ],
      proof: {
        title: "Example from our work",
        items: [
          {
            kind: "Strategy and creative agency",
            title: "Client memory for an agency",
            body: "Everything the agency knows about a client in one card. The Planner drafts next month's plan with the memory of past campaigns, and the Checker reviews every piece before it goes out.",
            metric: { value: "Full history", label: "of the client relationship behind every campaign" },
          },
        ],
      },
      faq: {
        title: "Questions we hear most often",
        items: [
          {
            q: "Where do we start?",
            a: "With one area where people lose the most time looking for information, for example client history or procedures. We choose it together on the first call.",
          },
          {
            q: "Do we have to move all our documents?",
            a: "No. We connect the base to the places where documents already live and bring in only what is needed. Order comes first, migration second.",
          },
          {
            q: "Who makes sure the answers are correct?",
            a: "Every answer points to its source, and every area has an owner on your side. We monitor quality and fix gaps as part of running the base.",
          },
          {
            q: "How much does it cost?",
            a: "It depends on the number of sources and the scope. After the first call you get a plan of stages and know the price of the first one before we start.",
          },
          {
            q: "What if we stop working together?",
            a: "The data and the code are yours, and the solution is documented, so another team can keep running it.",
          },
        ],
      },
      cta: {
        microCopy: "You know the price of each stage before we start it.",
        label: "Book a call about the second brain",
        href: "/book?z=second-brain-sekcja",
      },
    },
  },
  pl: {
    card: {
      title: "Drugi mózg firmy",
      description: "Jedno miejsce, w którym żyje wiedza Twojej firmy i w którym znajdują ją ludzie oraz agenci AI. Budujemy je i prowadzimy na produkcji, żeby było aktualne.",
      tags: ["Baza wiedzy", "Agenci AI", "Wyszukiwanie", "Porządek w danych"],
    },
    page: {
      eyebrow: "05 / Drugi mózg firmy",
      headline: { text: "To, co wie Twoja firma,", accent: "dostępne dla każdego, kto tego potrzebuje." },
      lead: "Wiedza leży w mailach, dokumentach, czatach i w głowach kilku osób. Gdy ich nie ma, praca staje. Budujemy drugi mózg Twojej organizacji: jedną bazę wiedzy, o którą mogą pytać ludzie i agenci AI, z jasnymi właścicielami i zasadami. Prowadzimy ją też po wdrożeniu, bo baza, którą nikt się nie opiekuje, po kilku miesiącach się starzeje.",
      heroCta: {
        microCopy: "Po pierwszej rozmowie dostajesz plan etapów z ceną pierwszego z nich.",
        label: "Umów rozmowę",
        href: "/book?z=second-brain-hero",
      },
      problems: {
        title: "Gdzie zwykle jest problem",
        items: [
          "Odpowiedź gdzieś jest, ale nikt nie wie, w którym folderze, mailu czy czacie.",
          "Nowa osoba potrzebuje tygodni pytania kolegów, zanim zacznie pracować samodzielnie.",
          "Gdy odchodzi doświadczony pracownik, jego wiedza odchodzi razem z nim.",
          "Krąży kilka wersji tej samej procedury i nikt nie wie, która jest aktualna.",
          "Agenci AI odpowiadają na podstawie nieaktualnych albo niepełnych dokumentów, bo nikt nie dba o dane.",
          "Wiki założono raz, uzupełniano przez miesiąc i porzucono.",
        ],
      },
      features: {
        title: "Co robi drugi mózg",
        items: [
          {
            title: "Jedno miejsce na wiedzę",
            body: "Dokumenty, procedury, decyzje, historia klientów i odpowiedzi z maili oraz czatów trafiają do jednej bazy, ze źródłami, które można sprawdzić.",
          },
          {
            title: "Pytania zwykłym językiem",
            body: "Zadajesz pytanie i dostajesz odpowiedź z odnośnikiem do dokumentu źródłowego. Agent AI korzysta z tej samej bazy, więc pracuje na tych samych faktach co Twój zespół.",
          },
          {
            title: "Pamięć klientów i projektów",
            body: "Wszystko, co firma wie o kliencie lub projekcie, w jednej karcie: historia, ustalenia, decyzje i osoby, które w tym brały udział.",
          },
          {
            title: "Porządek w danych",
            body: "Usuwamy duplikaty, oznaczamy, co jest aktualne, a co przestarzałe, i ustalamy strukturę, żeby wyszukiwanie dawało użyteczne wyniki.",
          },
          {
            title: "Właściciele i zasady",
            body: "Każdy obszar ma właściciela, a zasady jasno mówią, kto co widzi i kto co zmienia. Wrażliwe dane zostają tam, gdzie powinny.",
          },
          {
            title: "Aktualizacja na produkcji",
            body: "Nowa wiedza wpływa do bazy w trakcie pracy. Pilnujemy jakości, uzupełniamy braki i wycofujemy stare treści, żeby baza pozostała wiarygodna.",
          },
        ],
      },
      steps: {
        title: "Jak pracujemy",
        items: [
          {
            title: "Mapujemy wiedzę",
            body: "Rozmawiamy z osobami, które tę wiedzę mają, i spisujemy źródła: systemy, foldery, skrzynki. Razem wybieramy obszar, od którego zaczniemy.",
          },
          {
            title: "Porządkujemy",
            body: "Czyścimy źródła, ustalamy strukturę i właścicieli oraz decydujemy, co trafia do bazy, a co nie.",
          },
          {
            title: "Budujemy i łączymy",
            body: "Budujemy bazę, łączymy ją z Twoimi narzędziami i uruchamiamy nad nią wyszukiwanie oraz agentów AI. Zespół testuje ją na prawdziwych pytaniach.",
          },
          {
            title: "Prowadzimy na produkcji",
            body: "Utrzymujemy bazę w aktualności, sprawdzamy jakość odpowiedzi, zajmujemy się dostępami i rozszerzamy ją na kolejne obszary firmy.",
          },
        ],
      },
      sections: [
        {
          title: "Co dostajesz i co należy do Ciebie",
          body: "Bazę wiedzy działającą na Twoich serwerach lub w Twojej chmurze, połączoną z narzędziami, których już używasz. Panel, w którym Twój zespół widzi, co dodano, o co pytano i z jakich źródeł pochodziły odpowiedzi. Dane i kod zostają u Ciebie, a rozwiązanie jest opisane, więc inny zespół może je prowadzić bez nas.",
        },
        {
          title: "Twoje dane i modele AI",
          body: "Przed startem ustalamy, które dane mogą trafiać do modeli AI, gdzie są przetwarzane i kto ma do nich dostęp. Pracujemy na Claude, ChatGPT i Gemini, a także na modelach otwartych, w tym na polskim Bieliku, które mogą działać w całości na Twoich serwerach. Konta, repozytorium i klucze zakładamy na Twoją firmę.",
        },
        {
          title: "Dla kogo to jest",
          body: "Dla firm zatrudniających od 50 do 300 osób, w których wiedza jest rozproszona po wielu miejscach i osobach: agencji, kancelarii, firm inżynieryjnych i budowlanych, firm usługowych. Nie potrzebujesz gotowej specyfikacji. Wystarczy, że wiesz, gdzie ludzie tracą najwięcej czasu na szukanie informacji.",
        },
        {
          title: "Kiedy nie jesteśmy dobrym wyborem",
          body: "Jeśli nikt w firmie nie chce odpowiadać za wiedzę w swoim obszarze, baza się zestarzeje i powiemy to na pierwszej rozmowie. Jeśli chcesz tylko chatbota nad folderem plików, wystarczy prostsze narzędzie i powiemy, jakie.",
        },
      ],
      proof: {
        title: "Przykład z naszej pracy",
        items: [
          {
            kind: "Agencja strategiczno-kreatywna",
            title: "Pamięć klienta dla agencji",
            body: "Wszystko, co agencja wie o kliencie, w jednej karcie. Planer układa plan na kolejny miesiąc z pamięcią poprzednich kampanii, a Weryfikator sprawdza każdy materiał przed wysyłką.",
            metric: { value: "Cała historia", label: "współpracy z klientem przy każdej kampanii" },
          },
        ],
      },
      faq: {
        title: "Najczęstsze pytania",
        items: [
          {
            q: "Od czego zacząć?",
            a: "Od jednego obszaru, w którym ludzie tracą najwięcej czasu na szukanie informacji, na przykład historii klientów albo procedur. Wybieramy go razem na pierwszej rozmowie.",
          },
          {
            q: "Czy musimy przenosić wszystkie dokumenty?",
            a: "Nie. Łączymy bazę z miejscami, w których dokumenty już są, i wprowadzamy tylko to, co potrzebne. Najpierw porządek, potem migracja.",
          },
          {
            q: "Kto dba o to, żeby odpowiedzi były poprawne?",
            a: "Każda odpowiedź wskazuje źródło, a każdy obszar ma właściciela po Twojej stronie. Jakość monitorujemy i uzupełniamy braki w ramach prowadzenia bazy.",
          },
          {
            q: "Ile to kosztuje?",
            a: "To zależy od liczby źródeł i zakresu. Po pierwszej rozmowie dostajesz plan etapów i znasz cenę pierwszego, zanim zaczniemy.",
          },
          {
            q: "Co, jeśli przestaniemy współpracować?",
            a: "Dane i kod należą do Ciebie, a rozwiązanie jest opisane, więc inny zespół może je dalej prowadzić.",
          },
        ],
      },
      cta: {
        microCopy: "Cenę każdego etapu znasz, zanim go zaczniemy.",
        label: "Umów rozmowę o drugim mózgu",
        href: "/book?z=second-brain-sekcja",
      },
    },
  },
};
