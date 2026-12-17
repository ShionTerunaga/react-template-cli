export const textColor = {
    textNormal: "text-[#333]",
    textWhite: "text-white",
} as const;

export const backgroundColor = {
    likeBlue: "bg-[aqua]",
    likeGreen: "bg-[#33ffcc]",
    popupBackground: "bg-black/60",
} as const;

export type TextTheme = keyof typeof textColor;
export type BackgroundTheme = keyof typeof backgroundColor;
