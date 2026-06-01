export const siteConfig = {
  name: "Poznávání podstaty",
  shortName: "PPP",
  motto: "Naplněný život, důvěryhodná společnost, budoucnost",
  description:
    "Projekt pro lidi, kteří chtějí přemýšlet o člověku, společnosti, pravdě, morálce a smysluplném životě.",
  url: "https://poznavani-podstaty.cz",
  author: "Poznávání podstaty",
  email: "napiste@poznavani-podstaty.cz",
  youtube: "https://www.youtube.com/@poznavanipodstaty2692",
  socials: [
    {
      label: "YouTube",
      href: "https://www.youtube.com/@poznavanipodstaty2692"
    },
    {
      label: "Současný web",
      href: "https://poznavani-podstaty.webnode.cz/"
    }
  ],
  navigation: [
    { label: "Začni zde", href: "/zacni-zde/" },
    { label: "Přednášky", href: "/prednasky/" },
    { label: "Citáty", href: "/citaty/" },
    { label: "Témata", href: "/temata/" },
    { label: "O projektu", href: "/o-projektu/" },
    { label: "Kontakt", href: "/kontakt/" }
  ]
};

export const topicLabels: Record<string, string> = {
  clovek: "Člověk",
  spolecnost: "Společnost",
  mocne-pojmy: "Mocné pojmy",
  pravda: "Pravda",
  moralka: "Morálka",
  komunikace: "Komunikace",
  rodina: "Rodina",
  smysl-zivota: "Smysl života",
  majetek: "Majetek",
  emoce: "Emoce"
};

export const seriesLabels: Record<string, string> = {
  basic: "Základní přednášky",
  nadivoko: "PPP Nadivoko",
  commentary: "Komentáře a doplňky"
};

export const levelLabels: Record<string, string> = {
  start: "Začátečník",
  deep: "Hlubší studium",
  extra: "Doplňkové"
};
