import { useState } from "preact/hooks";
import { chatService, ConversationDto } from "./ChatService";
import { TextInputAndButton } from "./TextInputAndButton";
import { ConversationCard } from "./ConversationCard";
import './LeftPane.css';

export function LeftPane({ selected, onSelect }: {
    selected?: ConversationDto,
    onSelect: (conversation: ConversationDto) => void
}) {
    let [invite, setInvite] = useState("");
    return <div class="LeftPane">
        <p>My tag: {chatService.inbox.user.tag}</p>
        <TextInputAndButton icon="add" value={invite} onChange={setInvite} buttonContent="Invite"
            placeholder="Tag"
            onClick={() => {
                if (invite) {
                    setInvite("");
                    chatService.send({ type: "contactRequest", email: invite, firstMessage: "Hello" });
                }
            }} />
        <div className="conversations">
            {chatService.inbox.conversations.map(x =>
                <ConversationCard key={x.channelId} conversation={x}
                    selected={x === selected} onSelect={() => onSelect(x)} />)}
        </div>
    </div>
}