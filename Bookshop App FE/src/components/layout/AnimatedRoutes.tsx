import { useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import Home from "../home";
import AllBooks from "../home/AllBooks";
import MyLoans from "../loans/MyLoans";

const pageIn = keyframes`
	from { opacity: 0; transform: translateY(12px); }
	to { opacity: 1; transform: none; }
`;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function AnimatedRoutes() {
	const { pathname, hash, key } = useLocation();
	const lastPath = useRef(pathname);

	// The router doesn't scroll by itself. Same page: glide to the section (or the top);
	// new page: start at the top while it fades in. `key` re-runs this when the same link is clicked again.
	useEffect(() => {
		const samePage = lastPath.current === pathname;
		lastPath.current = pathname;
		const behavior: ScrollBehavior = samePage && !prefersReducedMotion() ? "smooth" : "instant";
		const target = hash && document.getElementById(hash.slice(1));
		if (target) target.scrollIntoView({ behavior });
		else window.scrollTo({ top: 0, behavior });
	}, [pathname, hash, key]);

	return (
		<Box
			key={pathname}
			sx={{
				animation: `${pageIn} 400ms cubic-bezier(0.2, 0, 0, 1)`,
				"@media (prefers-reduced-motion: reduce)": { animation: "none" },
			}}
		>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/books" element={<AllBooks />} />
				<Route path="/my-books" element={<MyLoans />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
		</Box>
	);
}
