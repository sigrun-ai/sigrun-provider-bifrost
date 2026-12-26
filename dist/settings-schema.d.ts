/**
 * @sigrun/provider-bifrost's declared settings (settings rework, Task 8):
 * the whole scoped surface — the two publish flags, the gateway URL, the
 * native-protocol gates, the per-member thinking ladders and the
 * management credential — as one JSON Schema, declared through
 * `host.settings.declare`. Core draws the settings page's form from it,
 * applies the defaults and repairs a malformed stored value back to its
 * default; the per-key issues the deleted `parseBifrostSettings` collected
 * are now core's load-time warning.
 *
 * Every key is `restart` (`x-sigrun-apply`): the factory reads this surface
 * ONCE and bakes it into the provider (both publish modes, the base URL,
 * the native surfaces, the thinking ladders and the management credential
 * all reach the model builders at discovery time), so an edited value lands
 * at the next boot — the contract the port already documents.
 *
 * THE MANAGEMENT KEY IS A SECRET (`writeOnly`). Core keeps its value in
 * this extension's section of `secrets.json` under the bare property name
 * (`src/settings/schema/secrets.ts`: "a top-level secret keeps its bare
 * name") and never writes it back to `settings/provider-bifrost.json`; the
 * checked read hands the value to the factory and the settings page shows
 * it as a credential. A settings file that still carries one from before
 * the rework is handed to the factory too (a legacy fallback), and the
 * factory moves it into the secrets store and strips it from the file — see
 * `migrateLegacyManagementApiKey` in `src/index.ts` for why that move
 * cannot be left to the save path.
 */
import { type Static } from "@earendil-works/pi-schema";
/**
 * Widen a TypeBox schema to the host's structural JSON-Schema contract
 * (`SettingsJsonSchema = Readonly<Record<string, unknown>>`): TypeBox's
 * TObject carries no string index signature, but every schema it builds
 * IS a plain JSON object. The `Static` type stays on the original.
 */
/**
 * The host contract for an exported schema.
 *
 * `tsc --declaration` cannot name pi-schema's private `STATIC` brand on an
 * exported const (TS4023), and annotating the const itself would erase the
 * schema's `Static` type at every use. So the const keeps its inferred type and
 * the emitted .d.ts names THIS alias instead.
 */
export type SettingsJsonSchema = Readonly<Record<string, unknown>>;
/** Ambient env key for the gateway URL (read through the env seam). */
/**
 * The `x-sigrun-*` keywords are sigrun's own settings contract: the settings
 * form reads them, and pi-schema's `Annotations` type names none of them.
 * Merging them into that interface widens what every builder accepts, so the
 * schema below reads exactly as its JSON does — no cast, and `Static<...>`
 * keeps describing the settings object.
 */
declare module "@earendil-works/pi-schema" {
    interface Annotations<T = unknown> {
        "x-sigrun-apply"?: "live" | "restart";
        "x-sigrun-summary"?: readonly string[];
        "x-sigrun-key"?: string;
        "x-sigrun-env"?: string;
        "x-sigrun-overridable"?: boolean;
        "x-sigrun-model"?: string;
        "x-sigrun-inherit"?: boolean;
        writeOnly?: boolean;
        enum?: readonly (string | number | boolean | null)[];
        additionalProperties?: unknown;
    }
}
export declare const BIFROST_BASE_URL_ENV = "BIFROST_BASE_URL";
/**
 * Ambient env fallback for the management credential (read through the env
 * seam). A deployment can inject it as an env var instead of storing the
 * secret; the declared settings value outranks it.
 */
export declare const BIFROST_MANAGEMENT_API_KEY_ENV = "BIFROST_MANAGEMENT_API_KEY";
/**
 * pi's thinking-level names, in ladder order — the set a member's override
 * may name and the ladder `catalog.ts` publishes when it names none.
 */
export declare const THINKING_LEVELS: readonly ["minimal", "low", "medium", "high", "xhigh", "max"];
export type ThinkingLevelName = (typeof THINKING_LEVELS)[number];
declare const bSettingsSource: import("@earendil-works/pi-schema").Schema<{
    publishChains: boolean;
    publishUpstream: boolean;
    baseUrl?: string | undefined;
    nativeProtocols?: {
        responses: boolean;
        messages: boolean;
        responsesModels?: string[] | undefined;
        messagesModels?: string[] | undefined;
    } | undefined;
    thinkingOverrides?: {} | undefined;
    managementApiKey?: string | undefined;
}>;
/**
 * The exported schema. The annotation is for DECLARATION EMIT: pi-schema brands
 * a schema with a private `STATIC` symbol that `tsc --declaration` cannot name
 * on an exported const (TS4023). The settings TYPE derives from the unexported
 * `bSettingsSource`, so `Static<>` still describes the settings object.
 */
export declare const BIFROST_SETTINGS_SCHEMA: Readonly<Record<string, unknown>>;
/** The schema's static type, with the one place it needs help. */
export type BifrostSettings = Omit<Static<typeof bSettingsSource>, "thinkingOverrides"> & {
    /**
     * TypeBox's `Static` gives `{}` for an object whose only value schema is
     * `additionalProperties` (no index signature), while the stored shape is
     * a name → ladder map. This restates it; the JSON Schema above is the
     * authority on validity.
     */
    thinkingOverrides?: Record<string, string[]>;
};
/** The native-surface selection as the catalog builders consume it. */
export type NativeProtocols = NonNullable<BifrostSettings["nativeProtocols"]>;
export {};
