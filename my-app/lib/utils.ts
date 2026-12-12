import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * CSS 클래스 이름을 합쳐 주는 도우미 함수입니다. (shadcn 표준 방식)
 *
 * 하는 일 두 가지:
 *  1. clsx: 조건에 따라 클래스를 넣거나 뺍니다.
 *     예) cn("p-2", isActive && "font-bold") → isActive가 true일 때만 font-bold가 붙음
 *  2. twMerge: Tailwind 클래스끼리 충돌하면 뒤에 온 것만 남깁니다.
 *     예) cn("p-2", "p-4") → "p-4"
 *
 * (비유: 옷을 겹쳐 입을 때 같은 자리의 옷은 마지막에 입은 것만 보이게 정리해 주는 옷걸이)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
