import { useState } from "preact/hooks";
import { LeftPane } from "./LeftPane";
import { RightPane } from "./RightPane";
import { ConversationDto } from "./ChatService";
import './Main.css';  
import './LeftPane.css';
import './RightPane.css';

export function Main() {
    let [selected, setSelected] = useState<ConversationDto>();
    return <div class={ "Main" + (selected === undefined ? " left" : " right") }>
        <LeftPane selected={selected} onSelect={setSelected}/>
        <RightPane conversation={selected} 
                    onBack={ () => { setSelected(undefined) } }/>
    </div>
}