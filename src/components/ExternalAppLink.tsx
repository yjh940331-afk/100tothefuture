"use client";

import type { AnchorHTMLAttributes } from "react";
import { isMobileDevice } from "@/lib/open-external";

type ExternalAppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

// 카톡·인스타·유튜브처럼 모바일에서 앱으로 넘어가는 외부 링크.
// 데스크톱은 새 탭, 모바일은 같은 탭으로 열어 돌아왔을 때 빈 탭이 남지 않게 한다.
export function ExternalAppLink({ href, onClick, ...props }: ExternalAppLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (isMobileDevice()) {
          event.preventDefault();
          window.location.href = href;
        }
      }}
    />
  );
}
