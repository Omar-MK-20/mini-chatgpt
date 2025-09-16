import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Message } from "@/types/chat";
import { formatTime } from "@/lib/helpers";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

export function MessageItem({ message }: { message: Message }) {
	const isUser = message.role === "user";
	return (
		<div className={`flex w-full items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
			{!isUser && (
				<Avatar>
					<AvatarFallback>A</AvatarFallback>
				</Avatar>
			)}
			<div className={`max-w-[80%] rounded-2xl px-4 py-2 ${isUser ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-800"}`}>
				<div className="text-base leading-relaxed [&_*]:break-words">
					<ReactMarkdown
						remarkPlugins={[remarkGfm]}
						components={{
							code({ inline, className, children, ...props }: any) {
								const match = /language-(\w+)/.exec(className || "");
								return !inline && match ? (
									<SyntaxHighlighter
										{...props}
										style={oneDark}
										language={match[1]}
										PreTag="div"
										customStyle={{ margin: 0, borderRadius: "0.5rem" }}
									>
										{String(children).replace(/\n$/, "")}
									</SyntaxHighlighter>
								) : (
									<code className={`rounded bg-black/10 px-1 py-0.5 ${className || ""}`} {...props}>
										{children}
									</code>
								);
							},
							pre({ children }: any) {
								return <pre className="my-2 overflow-x-auto rounded-lg" >{children}</pre>;
							},
							a({ href, children }: any) {
								return (
									<a href={href} target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-4">
										{children}
									</a>
								);
							},
							ul({ children }: any) {
								return <ul className="list-disc pl-5 space-y-1">{children}</ul>;
							},
							ol({ children }: any) {
								return <ol className="list-decimal pl-5 space-y-1">{children}</ol>;
							},
							h1({ children }: any) { return <h1 className="text-xl font-semibold">{children}</h1>; },
							h2({ children }: any) { return <h2 className="text-lg font-semibold mt-2">{children}</h2>; },
							h3({ children }: any) { return <h3 className="text-base font-semibold mt-2">{children}</h3>; },
							p({ children }: any) { return <p className="mb-2 leading-relaxed">{children}</p>; },
						}}
					>
						{message.content}
					</ReactMarkdown>
				</div>
				<p className={`mt-1 text-[12px] opacity-70 ${isUser ? "text-white" : "text-gray-600"}`}>{formatTime(message.timestamp)}</p>
			</div>
			{isUser && (
				<Avatar>
					<AvatarFallback>U</AvatarFallback>
				</Avatar>
			)}
		</div>
	);
}