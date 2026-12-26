
export interface UdhezuesiStep {
  id: number;
  title: string;
  what: string;
  when: string;
  where: string;
  link: string;
}

export const udhezuesi: UdhezuesiStep[] = [
  {
    id: 1,
    title: "SMU – Sistemi për Menaxhimin Universitar",
    what: "Përdore SMU-në për të parë informatat dhe shërbimet e tua studentore.",
    when: "Që nga fillimi i vitit akademik.",
    where: "Kyçu në SMU me llogarinë tënde studentore.",
    link: "https://smu.umib.net/",
  },
  {
    id: 2,
    title: "Orari i ligjëratave",
    what: "Kontrollo orarin për të parë kur dhe ku mbahen ligjëratat.",
    when: "Para fillimit të javës dhe para ligjëratave.",
    where: "Kontrollo orarin në SMU dhe njoftimet zyrtare.",
    link: "https://smu.umib.net/",
  },
  {
    id: 3,
    title: "Paraqitja e provimeve",
    what: "Paraqiti provimet për lëndët që dëshiron t'i provosh.",
    when: "Gjatë afatit të caktuar për paraqitjen e provimeve.",
    where: "SMU → Lëndët → Paraqit provimet.",
    link: "https://smu.umib.net/Fleteparaqitja",
  },
  {
    id: 4,
    title: "Biblioteka",
    what: "Përdore bibliotekën për huazimin e librave dhe për të studiuar.",
    when: "Gjatë orarit të punës së bibliotekës.",
    where: "Biblioteka 1: Objekti 1, kati përdhes. Biblioteka 2: Objekti 2, kati i dytë.",
    link: "https://umib.net/wp-content/uploads/2022/11/Vendim-i-Senatit-Aprovohet-draft-Rregullorja-per-Bibliotek.pdf",
  },
];

export const informataPerTuKonfirmuar = [
  {
    title: "Lokacioni dhe orari aktual i shërbimeve studentore në FIMK",
    status: "Për t'u konfirmuar",
    link: "https://umib.net/",
  },
  {
    title: "Dokumentet që duhet të dorëzohen vetëm në zyrë",
    status: "Për t'u konfirmuar",
    link: "https://umib.net/",
  },
  {
    title: "Pranimi i certifikatës digjitale pa vulë fizike",
    status: "Për t'u konfirmuar",
    link: "https://smu.umib.net/",
  },
];
