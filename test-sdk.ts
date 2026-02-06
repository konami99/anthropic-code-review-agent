import { query } from "@anthropic-ai/claude-agent-sdk";

console.log("Testing SDK with a simple query...\n");

async function test() {
  try {
    for await (const message of query({
      prompt: "Say hello and list the files in the current directory.",
      options: {
        model: "claude-sonnet-4-20250514",
        allowedTools: ["Glob", "Read"],
        permissionMode: "bypassPermissions",
        maxTurns: 5
      }
    })) {
      console.log(`Message type: ${message.type}`);

      if (message.type === "assistant") {
        for (const block of message.message.content) {
          if ("text" in block) {
            console.log(`Text: ${block.text}`);
          }
        }
      }

      if (message.type === "result") {
        console.log(`Result: ${message.subtype}`);
        break;
      }
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

test();
