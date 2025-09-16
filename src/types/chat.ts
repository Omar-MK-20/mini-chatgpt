export interface Message {
	id: string;
	content: string;
	role: "user" | "assistant";
	timestamp: number;
}

export interface ChatSession {
	id: string;
	title: string;
	messages: Message[];
	createdAt: number;
}



export interface AIResponse {
	index: number
	message: Message
	finish_reason: string
	usage: Usage[]
	via_ai_chat_service: boolean
}

export interface Message {
	annotations?: any[]
}

export interface Usage {
	type: string
	model: string
	amount: number
	cost: number
}

export interface AIErrorResponse {
	success: boolean
	error: string
}
