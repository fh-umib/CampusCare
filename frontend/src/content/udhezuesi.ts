
export interface UdhezuesiStep {
  id: number;
  title: string;
  what: string;
  when: string;
  where: string;
  link: string;
  buttonText: string;
}

export const udhezuesi: UdhezuesiStep[] = [
  {
    id: 1,
    title: "SMU – Sistemi për Menaxhimin Universitar",
    what: "Përdore SMU-në për të parë informatat dhe shërbimet e tua studentore.",
    when: "Që nga fillimi i vitit akademik.",
    where: "Kyçu në SMU me llogarinë tënde studentore.",
    link: "https://smu.umib.net/",
    buttonText: "Hap SMU-në",
  },
  {
    id: 2,
    title: "Orari i ligjëratave",
    what: "Kontrollo orarin për të parë kur dhe ku mbahen ligjëratat.",
    when: "Para fillimit të javës dhe para ligjëratave.",
    where: "Kontrollo orarin e studentit në SMU.",
    link: "https://smu.umib.net/OrariStudenti",
    buttonText: "Hap orarin",
  },
  {
    id: 3,
    title: "Paraqitja e provimeve",
    what: "Paraqiti provimet për lëndët që dëshiron t'i provosh.",
    when: "Gjatë afatit të caktuar për paraqitjen e provimeve.",
    where: "SMU → Lëndët → Paraqit provimet.",
    link: "https://smu.umib.net/Fleteparaqitja",
    buttonText: "Hap paraqitjen e provimeve",
  },
  {
    id: 4,
    title: "Biblioteka",
    what: "Përdore bibliotekën për huazimin e librave dhe për të studiuar. Për shërbimet e bibliotekës duhet ta kesh ID-kartelën studentore.",
    when: "Shërbimi: 08:00–16:00. Studimi: deri në 18:00. Gjatë afateve, biblioteka punon edhe të shtunave, 09:00–15:00.",
    where: "Biblioteka 1: Objekti 1, kati përdhes. Biblioteka 2: Objekti 2, kati i dytë.",
    link: "https://umib.net/wp-content/uploads/2022/11/Vendim-i-Senatit-Aprovohet-draft-Rregullorja-per-Bibliotek.pdf",
    buttonText: "Lexo rregulloren e bibliotekës",
  },
];

export const informataPerTuKonfirmuar = [
  {
    title: "Lokacioni dhe orari aktual i shërbimeve studentore në FIMK",
    status: "Për t'u konfirmuar",
  },
  {
    title: "Dokumentet që duhet të dorëzohen vetëm në zyrë",
    status: "Për t'u konfirmuar",
  },
  {
    title: "Pranimi i certifikatës digjitale pa vulë fizike",
    status: "Për t'u konfirmuar",
  },
];
