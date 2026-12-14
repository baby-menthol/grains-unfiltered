import { useState } from "react";
import Home from "./pages/HomePage";
import Generator from "./pages/GeneratorPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import UploadPage from "./pages/UploadPage";
import ComingSoonPage from "./pages/ComingSoonPage";

export default function App() {
	const [route, setRoute] = useState(
		() =>
			location.pathname.slice(1) ||
			(location.hash === "#generator" ? "generator" : "home"),
	);
	const [initial, setInitial] = useState(0);
	const go = (next, index = 0) => {
		setInitial(index);
		setRoute(next);
		if (next === "home") history.replaceState(null, "", "/");
		else history.pushState(null, "", `/${next}`);
	};
	if (route === "login" || route === "signup")
		return <AuthPage mode={route} go={go} />;
	if (route === "dashboard") return <DashboardPage go={go} />;
	if (route === "upload") return <UploadPage go={go} />;
	if (route === "generator")
		return <Generator back={() => go("home")} initialPattern={initial} />;
	if (route === "coming-soon") return <ComingSoonPage go={go} />;
	return (
		<Home
			goGenerator={(index = 0) => go("generator", index)}
			goComingSoon={() => go("coming-soon")}
			goLogin={() => go("login")}
		/>
	);
}
