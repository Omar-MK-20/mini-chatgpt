import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { Message, ChatSession, AIResponse, AIErrorResponse } from "@/types/chat";
import { Send, Trash2 } from "lucide-react";
import LoadingBubble from "../ui/LoadingBubble";
import { MessageItem } from "../ui/MessageItem";


const STORAGE_KEY = "mini-chatgpt-session";



function createSeedSession(): ChatSession {
	const now = Date.now();
	return {
		id: crypto.randomUUID(),
		title: "Welcome to Mini ChatGPT",
		createdAt: now,
		messages: [],
	};
}

async function getAIMsg(session: ChatSession): Promise<string> {
	console.log(session.messages)
	const response = await puter.ai.chat(session.messages).then((res: AIResponse) => {
		return res
	}).catch((error: AIErrorResponse) => {
		console.error("AI response error:", error);
		return error
	});
	console.log(response)
	return response.message.content
}


export function ChatApp() {
	const [session, setSession] = useState<ChatSession | null>(null);
	const [input, setInput] = useState("");
	const [isSending, setIsSending] = useState(false);
	const listRef = useRef<HTMLDivElement>(null);

	// Load from storage
	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed: ChatSession = JSON.parse(raw);
				setSession(parsed);
			} else {
				setSession(createSeedSession());
			}
		} catch {
			setSession(createSeedSession());
		}
	}, []);

	// Persist
	useEffect(() => {
		if (!session) return;
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
		} catch {
			// ignore quota/serialize errors for this demo
		}
	}, [session]);

	// Auto-scroll
	useEffect(() => {
		listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
	}, [session?.messages.length, isSending]);

	function clearChat() {
		const fresh = createSeedSession();
		setSession(fresh);
	}

	async function handleSendMessage() {
		if (!session) return;
		const content = input.trim();
		if (!content || isSending) return;
		setIsSending(true);
		const userMsg: Message = {
			id: crypto.randomUUID(),
			role: "user",
			content,
			timestamp: Date.now(),
		};
		setSession({ ...session, messages: [...session.messages, userMsg] });
		setInput("");

		await new Promise((r) => setTimeout(r, 1000));

		const error = Math.random() < 0.1;
		const assistantContent = error
			? "[Simulated error] Something went wrong. Try again."
			: await getAIMsg({ ...session, messages: [...session.messages, userMsg] });
		const aiMsg: Message = {
			id: crypto.randomUUID(),
			role: "assistant",
			content: assistantContent,
			timestamp: Date.now(),
		};
		setSession((prev) => (prev ? { ...prev, messages: [...prev.messages, aiMsg] } : prev));
		setIsSending(false);
	}

	function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSendMessage();
		}
	}

	if (!session) return null;

	return (
		<div className="min-h-screen w-full bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
			<div className="mx-auto w-full max-w-4xl">
				<Card className="border-indigo-100/60 shadow-lg">
					<CardHeader className="flex items-center justify-between md:flex-row md:items-center">
						<div className="flex w-full items-center justify-between gap-4">
							<CardTitle className="text-indigo-800">Mini ChatGPT Clone</CardTitle>
							<div className="flex items-center gap-2">
								<Button variant="outline" onClick={clearChat} title="Clear chat">
									<Trash2 className="h-4 w-4 mr-2" /> Clear
								</Button>
							</div>
						</div>
					</CardHeader>
					<CardContent>
						<div
							ref={listRef}
							className="mb-4 h-[60vh] w-full overflow-y-auto rounded-lg bg-white p-4 shadow-inner md:h-[65vh]"
						>
							<div className="flex flex-col gap-4">
								{session.messages.map((m) => (
									<MessageItem key={m.id} message={m} />
								))}
								{isSending && <LoadingBubble />}
							</div>
						</div>

						<div className="flex items-end gap-2">
							<Textarea
								value={input}
								onChange={(e) => setInput(e.target.value)}
								onKeyDown={onKeyDown}
								placeholder="Type a message... (Shift+Enter for newline)"
								className="min-h-[56px] flex-1"
							/>
							<Button onClick={handleSendMessage} disabled={!input.trim() || isSending} className="h-[56px]">
								<Send className="h-4 w-4 mr-2" /> Send
							</Button>
						</div>

						<p className="mt-3 text-xs text-gray-500">
							Fully client-side. Sessions persist in your browser. No network calls.
						</p>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}





export default ChatApp;
