import type { Option } from "ts-utility-kit/option";
import { techSchema, type Css } from "@/shared/tech.static";
import { cssCommand } from "../css/css-core";
import { isCss } from "./validation";

export async function selectCss(
    optionCss: Option<unknown>,
    csses: ReadonlyArray<(typeof techSchema.css)[number]> = techSchema.css
) {
    const isAllowedCss = (value: unknown): value is Css =>
        isCss(value) && csses.some((css) => css.value === value);

    return await cssCommand<Css>({
        optionCss,
        isCss: isAllowedCss,
        csses: csses.map(({ label, value }) => ({
            title: label,
            value
        }))
    });
}
