export type Lan = "en" | "fr" | "ar" | "fa"

export type LanObj = {
  title: string;
  flag: string;
  text: string;
}

export type LanDetail = Record<Lan, LanObj> 