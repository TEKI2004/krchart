import { render } from 'preact';
import './index.css';
import { Login } from './Login';
import { Main } from './Main';
import { useState, useEffect } from 'preact/hooks';
import { chatService } from './ChatService';

import "./Pwa";

export function App() {	
	Notification.requestPermission();
	let [renderCount, setRenderCount] = useState(1);
	console.log("App render count: " + renderCount);
	useEffect(() => {
		const listener = () => setRenderCount(x => x + 1);
		chatService.addListener(listener);
		return () => chatService.removeListener(listener);
	}, []);

	if (localStorage["theme"] === "light") {
		document.documentElement.classList.add("theme-light");
	}
	let [loggedIn, setLoggedIn] = useState(false);
	useEffect(() => {
		const listener = () => setLoggedIn(!!chatService.inbox);
		chatService.addListener(listener);
		return () => chatService.removeListener(listener);
	}, []);
	return chatService.inbox ? <Main /> : <Login />;
}

render(<App />, document.getElementById('app'));
