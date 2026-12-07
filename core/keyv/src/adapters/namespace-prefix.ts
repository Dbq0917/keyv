/**
 * The separator placed between a namespace and a key when an adapter prefixes keys itself.
 */
export const defaultNamespaceSeparator = "::";

/**
 * Data returned when a prefixed key is split into its namespace and its original key.
 */
export type KeyPrefixData = {
	/** The namespace extracted from the key, if present. */
	namespace?: string;
	/** The key without the namespace prefix. */
	key: string;
};

/**
 * Join a namespace and a key with the separator. The key is returned unchanged when no
 * namespace is given.
 * @param key - The key to prefix.
 * @param namespace - The namespace to place in front of the key.
 * @param separator - The string placed between the namespace and the key.
 * @returns The prefixed key, or the original key when no namespace is given.
 */
export function buildKeyPrefix(
	key: string,
	namespace: string | undefined,
	separator: string,
): string {
	if (namespace) {
		return `${namespace}${separator}${key}`;
	}

	return key;
}

/**
 * Split a prefixed key into its namespace and its original key. A key that does not start
 * with the namespace prefix is returned unchanged and carries no namespace.
 * @param key - The prefixed key to parse.
 * @param namespace - The namespace that may prefix the key.
 * @param separator - The string placed between the namespace and the key.
 * @returns The namespace, when it was found, and the key without its prefix.
 */
export function parseKeyPrefix(
	key: string,
	namespace: string | undefined,
	separator: string,
): KeyPrefixData {
	if (namespace && key.startsWith(`${namespace}${separator}`)) {
		return {
			namespace,
			key: key.slice(namespace.length + separator.length),
		};
	}

	return { key };
}
