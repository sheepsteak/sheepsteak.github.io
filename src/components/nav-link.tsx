import type { FC, PropsWithChildren } from "react";
import { Link, useLocation } from "react-router";

type Props = PropsWithChildren<{
  exact?: boolean;
  href: string;
}>;

export const NavLink: FC<Props> = ({ children, exact, href }) => {
  const { pathname } = useLocation();

  const isActive = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      className={`p-2 text-xl ${
        isActive ? "bg-black text-yellow-300" : "bg-yellow-300"
      }`}
      to={href}>
      {children}
    </Link>
  );
};
