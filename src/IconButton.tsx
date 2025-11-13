import "./IconButton.css";
import { Ref } from 'preact';

export type IconButtonProps = {
    icon: string;
    buttonContent?: string;
    onClick?: () => void;
    btnRef?: Ref<HTMLButtonElement>;
}


export function IconButton({ icon, buttonContent, onClick, btnRef }: IconButtonProps) {
    return <button type="button" onClick={onClick} class="IconButton" ref={btnRef}>
        <span class="material-symbols-outlined">
            { icon }
        </span>
        { buttonContent }
    </button>
}
