import clsx from "clsx";
import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

/**
 * This component is a simple page layout component to help with design consistency
 * Feel free to modify this component to fit your needs
 */
export const Page = (props: { children: ReactNode; className?: string }) => {
	return (
		<div
			className={twMerge(
				clsx(
					"flex h-dvh flex-col fixed inset-0 overflow-hidden",
					props.className,
				),
			)}
		>
			{props.children}
		</div>
	);
};

const Header = (props: { children: ReactNode; className?: string }) => {
	return (
		<header
			className={twMerge(
				"bg-white flex flex-col justify-center z-10 flex-shrink-0",
				clsx(props.className),
			)}
		>
			{props.children}
		</header>
	);
};

const Main = (props: { children: ReactNode; className?: string }) => {
	return (
		<main
			className={twMerge(
				clsx(
					"bg-white flex-1 overflow-y-auto p-6 pt-3 min-h-0",
					props.className,
				),
			)}
		>
			{props.children}
		</main>
	);
};

const Footer = (props: { children: ReactNode; className?: string }) => {
	return (
		<footer
			className={twMerge(
				"bg-white px-6 pb-[35px] flex-shrink-0",
				clsx(props.className),
			)}
		>
			{props.children}
		</footer>
	);
};

Page.Header = Header;
Page.Main = Main;
Page.Footer = Footer;
