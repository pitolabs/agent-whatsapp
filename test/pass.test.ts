import { describe, expect, test } from "bun:test";
import { RequestContext } from "@mastra/core/request-context";
import { grantPass, Inbox, type InboxFile, whoOf } from "../src/index.ts";

const WHERE = "WhatsApp da loja";
const file = (name: string): InboxFile => ({ name, mimeType: "application/pdf", data: new Uint8Array([1, 2, 3]) });

describe("pass", () => {
	test("a granted run is that sender in that conversation", () => {
		const rc = new RequestContext();
		grantPass(rc, { conversation: "c1", sender: "15550100100" });
		expect(whoOf({ requestContext: rc }, WHERE)).toEqual({ conversation: "c1", sender: "15550100100" });
	});

	test("a run without a pass, or with a look-alike from a request body, is refused", () => {
		expect(() => whoOf({ requestContext: new RequestContext() }, WHERE)).toThrow("sem conversa do WhatsApp: escrita só pelo WhatsApp da loja");
		const forged = new RequestContext();
		forged.set("whatsappPass", { conversation: "c1", sender: "15550100100" });
		expect(() => whoOf({ requestContext: forged }, WHERE)).toThrow("escrita só pelo");
		expect(() => whoOf(undefined, WHERE)).toThrow("escrita só pelo");
	});
});

describe("Inbox", () => {
	test("keeps a conversation's latest files until a turn with files replaces them", () => {
		const inbox = new Inbox();
		inbox.setFiles("c1", [file("a.pdf")]);
		inbox.setFiles("c1", []);
		expect(inbox.files("c1").map((f) => f.name)).toEqual(["a.pdf"]);
		inbox.setFiles("c1", [file("b.pdf"), file("c.pdf")]);
		expect(inbox.files("c1").map((f) => f.name)).toEqual(["b.pdf", "c.pdf"]);
		expect(inbox.files("c2")).toEqual([]);
	});
});
