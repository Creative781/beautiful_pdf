/**
 * DOM helpers for table/image editor iframes (srcdoc).
 *
 * The iframe window has no Obsidian helpers, so elements are created with the
 * app window's global createDiv/createEl. Inserting them into the iframe
 * adopts them into its document.
 */

export function iframeCreateDiv(
	parent: HTMLElement,
	cls: string,
	attrs?: Record<string, string>,
): HTMLDivElement {
	const el = createDiv({ cls, attr: attrs });
	parent.appendChild(el);
	return el;
}

export function iframeInsertDiv(
	parent: HTMLElement,
	before: Node | null,
	cls: string,
	text?: string,
): HTMLDivElement {
	const el = createDiv({ cls, text });
	parent.insertBefore(el, before);
	return el;
}

export function iframeEnsureColgroup(
	table: HTMLTableElement,
): HTMLTableColElement {
	const existing = table.querySelector("colgroup");
	if (existing) return existing;
	const group = createEl("colgroup");
	table.insertBefore(group, table.firstChild);
	return group;
}

export function iframeAppendCol(group: Element): HTMLTableColElement {
	const col = createEl("col");
	group.appendChild(col);
	return col;
}
