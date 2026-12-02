import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import {
  CHAT_SYSTEM_PROMPT,
  DEFAULT_CHAT_MODEL,
  MAX_CHAT_MESSAGES,
  MAX_CHAT_MESSAGE_LENGTH,
  MAX_CHAT_OUTPUT_TOKENS,
  MAX_CHAT_REQUEST_BYTES,
  MAX_CHAT_TOTAL_CHARACTERS,
} from "@/lib/ai/config";
import { POST } from "./route";

vi.mock("@ai-sdk/google", () => ({
  google: vi.fn(() => ({ modelId: "mock-gemini-model" })),
}));

vi.mock("ai", async (importOriginal) => {
  const actual = await importOriginal<typeof import("ai")>();
  return { ...actual, streamText: vi.fn() };
});

type DataStreamOptions = NonNullable<
  Parameters<ReturnType<typeof streamText>["toDataStreamResponse"]>[0]
>;

const originalApiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const unavailableMessage =
  "The AI assistant is temporarily unavailable. Please try again later.";

function makeRequest(body: string, extraHeaders: HeadersInit = {}) {
  return new Request("http://localhost/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", ...extraHeaders },
    body,
  });
}

function makeJsonRequest(body: unknown) {
  return makeRequest(JSON.stringify(body));
}

function makeMessage(content: string, role: "user" | "assistant" | "system" = "user") {
  return { id: "message-id", role, content };
}

function mockDataStream(
  createResponse: (options: DataStreamOptions) => Response,
) {
  const toDataStreamResponse = vi.fn(
    (options?: DataStreamOptions) => createResponse(options ?? {}),
  );
  vi.mocked(streamText).mockReturnValue({
    toDataStreamResponse,
  } as unknown as ReturnType<typeof streamText>);
  return toDataStreamResponse;
}

async function expectRejected(
  response: Response,
  status: number,
  message: RegExp,
) {
  expect(response.status).toBe(status);
  await expect(response.json()).resolves.toMatchObject({
    error: expect.stringMatching(message),
  });
  expect(streamText).not.toHaveBeenCalled();
}

describe("POST /api/chat validation and streaming", () => {
  beforeEach(() => {
    process.env.GOOGLE_GENERATIVE_AI_API_KEY = "test-key";
    vi.mocked(streamText).mockReset();
    vi.mocked(google).mockClear();
  });

  afterEach(() => {
    if (originalApiKey === undefined) {
      delete process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    } else {
      process.env.GOOGLE_GENERATIVE_AI_API_KEY = originalApiKey;
    }
    vi.restoreAllMocks();
  });

  it("rejects a request without a messages array", async () => {
    await expectRejected(
      await POST(makeJsonRequest({})),
      400,
      /messages array/i,
    );
  });

  it("rejects a non-array messages value", async () => {
    await expectRejected(
      await POST(makeJsonRequest({ messages: "not-an-array" })),
      400,
      /messages array/i,
    );
  });

  it("rejects malformed JSON", async () => {
    await expectRejected(await POST(makeRequest("{invalid")), 400, /valid JSON/i);
  });

  it("rejects unsupported roles", async () => {
    await expectRejected(
      await POST(makeJsonRequest({ messages: [makeMessage("hello", "system")] })),
      400,
      /user or assistant text/i,
    );
  });

  it("rejects non-text message content", async () => {
    await expectRejected(
      await POST(
        makeJsonRequest({
          messages: [{ role: "user", content: { image: "not-supported" } }],
        }),
      ),
      400,
      /user or assistant text/i,
    );
  });

  it("rejects whitespace-only messages", async () => {
    await expectRejected(
      await POST(makeJsonRequest({ messages: [makeMessage("   ")] })),
      400,
      /non-empty text/i,
    );
  });

  it("rejects a message above the shared maximum", async () => {
    await expectRejected(
      await POST(
        makeJsonRequest({
          messages: [makeMessage("x".repeat(MAX_CHAT_MESSAGE_LENGTH + 1))],
        }),
      ),
      413,
      /2,000 characters or fewer/i,
    );
  });

  it("rejects more than the maximum number of messages", async () => {
    await expectRejected(
      await POST(
        makeJsonRequest({
          messages: Array.from(
            { length: MAX_CHAT_MESSAGES + 1 },
            (_, index) => makeMessage(`Message ${index}`),
          ),
        }),
      ),
      413,
      /at most 20 messages/i,
    );
  });

  it("rejects conversation text above the combined maximum", async () => {
    await expectRejected(
      await POST(
        makeJsonRequest({
          messages: Array.from({ length: 6 }, () =>
            makeMessage("x".repeat(1_800)),
          ),
        }),
      ),
      413,
      /10,000 characters or fewer/i,
    );
  });

  it("rejects request bodies over the byte limit while reading the stream", async () => {
    const body = JSON.stringify({
      messages: [makeMessage("x".repeat(MAX_CHAT_REQUEST_BYTES))],
    });
    expect(new TextEncoder().encode(body).byteLength).toBeGreaterThan(
      MAX_CHAT_REQUEST_BYTES,
    );

    await expectRejected(
      await POST(makeRequest(body)),
      413,
      /65,536 bytes or fewer/i,
    );
  });

  it("rejects a Content-Length above the byte limit before reading the body", async () => {
    await expectRejected(
      await POST(
        makeRequest("{}", {
          "content-length": String(MAX_CHAT_REQUEST_BYTES + 1),
        }),
      ),
      413,
      /65,536 bytes or fewer/i,
    );
  });

  it("returns 503 without calling the model when provider configuration is missing", async () => {
    delete process.env.GOOGLE_GENERATIVE_AI_API_KEY;

    await expectRejected(
      await POST(makeJsonRequest({ messages: [makeMessage("Hello")] })),
      503,
      /not configured/i,
    );
  });

  it("streams a valid request with bounded generation settings", async () => {
    const streamResponse = new Response('0:"Mocked portfolio reply."\n', {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
    const toDataStreamResponse = mockDataStream(() => streamResponse);

    const response = await POST(
      makeJsonRequest({
        messages: [makeMessage("What did I build in FocusBoard?")],
      }),
    );

    expect(response).toBe(streamResponse);
    expect(response.headers.get("content-type")).toContain("text/plain");
    await expect(response.text()).resolves.toContain("Mocked portfolio reply");
    expect(google).toHaveBeenCalledWith(DEFAULT_CHAT_MODEL);
    expect(streamText).toHaveBeenCalledWith(
      expect.objectContaining({
        system: CHAT_SYSTEM_PROMPT,
        maxSteps: 2,
        maxTokens: MAX_CHAT_OUTPUT_TOKENS,
        tools: expect.objectContaining({
          searchPortfolioProjects: expect.anything(),
        }),
      }),
    );
    expect(CHAT_SYSTEM_PROMPT).toMatch(/do not claim internet access/i);
    expect(CHAT_SYSTEM_PROMPT).toMatch(
      /verified results from\s+the portfolio search tool/i,
    );
    expect(toDataStreamResponse).toHaveBeenCalledOnce();
    expect(MAX_CHAT_REQUEST_BYTES).toBe(64 * 1024);
    expect(MAX_CHAT_TOTAL_CHARACTERS).toBe(10_000);
  });

  it("returns a generic streamed error instead of provider details", async () => {
    const rawProviderError = "private-gemini-diagnostic";
    const toDataStreamResponse = mockDataStream(({ getErrorMessage }) =>
      new Response(getErrorMessage?.(new Error(rawProviderError)) ?? ""),
    );
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);

    const response = await POST(
      makeJsonRequest({ messages: [makeMessage("Hello")] }),
    );

    await expect(response.text()).resolves.toBe(unavailableMessage);
    expect(toDataStreamResponse).toHaveBeenCalledOnce();
    expect(log.mock.calls.flat().join(" ")).not.toContain(rawProviderError);
  });

  it("returns a generic error when starting the provider request fails", async () => {
    const rawProviderError = "private-gemini-diagnostic";
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.mocked(streamText).mockImplementation(() => {
      throw new Error(rawProviderError);
    });

    const response = await POST(
      makeJsonRequest({ messages: [makeMessage("Hello")] }),
    );

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({
      error: unavailableMessage,
    });
    expect(log.mock.calls.flat().join(" ")).not.toContain(rawProviderError);
  });
});
