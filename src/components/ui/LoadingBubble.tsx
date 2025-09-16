import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatTime } from "@/lib/helpers";

export default function LoadingBubble() {
	return (
		<div className="flex items-start gap-3">
			<Avatar>
				<AvatarFallback>A</AvatarFallback>
			</Avatar>
			<div className="max-w-[80%] rounded-2xl bg-gray-100 px-4 py-2 text-gray-800">
				<p className="text-base leading-relaxed">
					<span className="inline-flex gap-1">
						<span className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:-0.2s]" />
						<span className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:-0.1s]" />
						<span className="h-2 w-2 animate-bounce rounded-full bg-gray-500" />
					</span>
				</p>
				<p className="mt-1 text-[12px] text-gray-600 opacity-70">{formatTime(Date.now())}</p>
			</div>
		</div>
	);
}