import { TextInput, TextInputProps } from "./TextInput";
import './TextInputAndButton.css';
import { IconButton, IconButtonProps } from "./IconButton";

export type TextInputAndButtonProps = IconButtonProps & TextInputProps; 

export function TextInputAndButton({icon, buttonContent, onClick, ...textInputProps }:
    TextInputAndButtonProps) {
    return <div class="TextInputAndButton">
        <TextInput {...textInputProps}  onEnter={ onClick }/>
        <IconButton icon={ icon } buttonContent={ buttonContent } onClick={ onClick } />
    </div>
}
