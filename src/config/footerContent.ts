export type FooterDownloadItem = { label: string; icon: string };
export type FooterPayItem = { label: string; icon: string };

export const FOOTER_DOWNLOADS: FooterDownloadItem[] = [
  { label: "IOS", icon: "/IosIcon.svg" },
  { label: "Android", icon: "/AndroidIcon.svg" },
  { label: "Android TV", icon: "/AndroidtvIcon.svg" },
  { label: "Windows", icon: "/WindowsIcon.svg" },
  { label: "Mac OS", icon: "/MacOsIcon.svg" },
  { label: "Linux", icon: "/LinuxIcon.svg" },
];

export const FOOTER_PAY_METHODS: FooterPayItem[] = [
  { label: "СБП", icon: "/SbpIcon.svg" },
  { label: "SberPay", icon: "/SberpayIcon.svg" },
  { label: "Tinkoff Pay", icon: "/TincoffpayIcon.svg" },
  { label: "Банковская карта", icon: "/BankCardIcon.svg" },
  { label: "Криптовалюта", icon: "/CryptoIcon.svg" },
];
