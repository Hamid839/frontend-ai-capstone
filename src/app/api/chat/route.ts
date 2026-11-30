
import { google } from "@ai-sdk/google";
import { convertToCoreMessages, streamText, type Message } from "ai";
import {
  CHAT_SYSTEM_PROMPT,
  CHAT_TEMPERATURE,
  DEFAULT_CHAT_MODEL,
  MAX_CHAT_MESSAGES,
  MAX_CHAT_MESSAGE_LENGTH,
  MAX_CHAT_OUTPUT_TOKENS,
  MAX_CHAT_REQUEST_BYTES,
  MAX_CHAT_TOTAL_CHARACTERS,
} from "@/lib/ai/config";
import { searchPortfolioProjects } from "@/lib/ai/tools/search-portfolio-projects";

export const maxDuration = 30;

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function logFailure(stage: string, error: unknown) {
  const errorName = error instanceof Error ? error.name : "UnknownError";
  console.error(`[api/chat] ${stage}`, errorName);
}

type ReadBodyResult =
  | { ok: true; body: unknown }
  | { ok: false; response: Response };

async function readJsonBody(req: Request): Promise<ReadBodyResult> {
  const contentLength = req.headers.get("content-length");
  if (
    contentLength &&
    /^\d+$/.test(contentLength) &&
    Number(contentLength) > MAX_CHAT_REQUEST_BYTES
  ) {
    return {
      ok: false,
      response: jsonError(
        `Request body must be ${MAX_CHAT_REQUEST_BYTES.toLocaleString()} bytes or fewer.`,
        413,
      ),
    };
  }

  if (!req.body) {
    return {
      ok: false,
      response: jsonError("Request body must be valid JSON.", 400),
    };
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_CHAT_REQUEST_BYTES) {
        try {
          await reader.cancel();
        } catch (error) {
          logFailure("Could not cancel oversized request body", error);
        }
        return {
          ok: false,
          response: jsonError(
            `Request body must be ${MAX_CHAT_REQUEST_BYTES.toLocaleString()} bytes or fewer.`,
            413,
          ),
        };
      }

      chunks.push(value);
    }
  } catch (error) {
    logFailure("Could not read request body", error);
    return {
      ok: false,
      response: jsonError("Request body could not be read.", 400),
    };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { ok: true, body: JSON.parse(text) as unknown };
  } catch {
    return {
      ok: false,
      response: jsonError("Request body must be valid JSON.", 400),
    };
  }
}

function normalizeMessage(value: unknown, index: number): Message | null {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value) ||
    !("role" in value) ||
    (value.role !== "user" && value.role !== "assistant") ||
    !("content" in value) ||
    typeof value.content !== "string"
  ) {
    return null;
  }

  return {
    id:
      "id" in value && typeof value.id === "string"
        ? value.id
        : `message-${index}`,
    role: value.role,
    content: value.content,
  };
}

export async function POST(req: Request) {
  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) return parsedBody.response;
  const { body } = parsedBody;

  if (
    typeof body !== "object" ||
    body === null ||
    Array.isArray(body) ||
    !("messages" in body) ||
    !Array.isArray(body.messages)
  ) {
    return jsonError("Request must include a messages array.", 400);
  }

  if (body.messages.length === 0) {
    return jsonError("Messages must contain user or assistant text.", 400);
  }
  if (body.messages.length > MAX_CHAT_MESSAGES) {
    return jsonError(
      `A request may contain at most ${MAX_CHAT_MESSAGES} messages.`,
      413,
    );
  }

  const messages = body.messages.map(normalizeMessage);

  if (!messages.every((message): message is Message => message !== null)) {
    return jsonError(
      "Each message must contain non-empty user or assistant text.",
      400,
    );
  }

  let totalCharacters = 0;
  for (const message of messages) {
    if (message.content.length > MAX_CHAT_MESSAGE_LENGTH) {
      return jsonError(
        `Each message must be ${MAX_CHAT_MESSAGE_LENGTH.toLocaleString()} characters or fewer.`,
        413,
      );
    }
    if (!message.content.trim()) {
      return jsonError("Messages must contain non-empty text.", 400);
    }

    totalCharacters += message.content.length;
    if (totalCharacters > MAX_CHAT_TOTAL_CHARACTERS) {
      return jsonError(
        `Conversation text must be ${MAX_CHAT_TOTAL_CHARACTERS.toLocaleString()} characters or fewer.`,
        413,
      );
    }
  }

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return jsonError(
      "The AI assistant is not configured. Please try again later.",
      503,
    );
  }

  try {
    const result = streamText({
      model: google(DEFAULT_CHAT_MODEL),
      system: CHAT_SYSTEM_PROMPT,
      messages: convertToCoreMessages(messages),
      temperature: CHAT_TEMPERATURE,
      maxTokens: MAX_CHAT_OUTPUT_TOKENS,
      tools: { searchPortfolioProjects },
      maxSteps: 2,
      onError: ({ error }) => {
        logFailure("Gemini stream failed", error);
      },
    });

    return result.toDataStreamResponse({
      getErrorMessage: () =>
        "The AI assistant is temporarily unavailable. Please try again later.",
    });
  } catch (error) {
    logFailure("Could not start Gemini chat", error);

    return jsonError(
      "The AI assistant is temporarily unavailable. Please try again later.",
      500,
    );
  }
}
