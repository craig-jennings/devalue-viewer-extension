export async function copyToClipboard(text: string) {
	try {
		await navigator.clipboard.writeText(text);
	} catch {
		const textarea = document.createElement('textarea');
		textarea.value = text;
		textarea.style.position = 'fixed';
		textarea.style.opacity = '0';
		document.body.append(textarea);
		textarea.select();

		try {
			if (!document.execCommand('copy')) throw new Error('Copy command was rejected');
		} finally {
			textarea.remove();
		}
	}
}
