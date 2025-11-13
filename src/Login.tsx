import { useRef, useState } from 'preact/hooks';
import { TextInput } from './TextInput';
import './Login.css'
import { chatService } from './ChatService';
import { IconButton } from './IconButton';

export function Login() {
    let [email, setEmail] = useState("");
    let [password, setPassword] = useState("");
    let [displayName, setDisplayName] = useState("");
    let [register, setRegister] = useState(false);

    const changeTheme = () => {
        localStorage["theme"] = localStorage["theme"] ? "" : "light";
        document.documentElement.classList.toggle("theme-light");
    }
    const btnRef = useRef<HTMLButtonElement>(null);
    const onEnterPressed = () => btnRef.current?.click();

    function loginRegister() {
        if (register) {
            chatService.send({ type: "register", email, password, displayName, staySignedIn: true });
        }
        else
            chatService.send({ type: "login", email, password, staySignedIn: true });
    }

    return <div class="Login">
        <span class="logo" onClick={changeTheme}>🗪</span>
        <TextInput value={email} onChange={setEmail} placeholder="Email (someone@example.com)" type="email" onEnter={onEnterPressed} />
        <TextInput value={password} onChange={setPassword} placeholder="Password" type="password" onEnter={onEnterPressed} />
        
        {
            register &&
            <TextInput value={displayName} onChange={setDisplayName} placeholder="Display Name (Agent John)" type="text" onEnter={onEnterPressed} />
        }

        <IconButton icon="login" buttonContent = {register ? "Register" : "Login"} onClick={loginRegister} btnRef={btnRef} />

        <p>{register ? "Switch back to " : "Have no account yet? Go and "}
            <a href="" onClick={e => {
                e.preventDefault();
                setRegister(!register);
            }}>
                {register ? "Login" : "Register"}
            </a>
        </p>

    </div>;
}
