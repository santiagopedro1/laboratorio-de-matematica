import Chart from 'chart.js/auto';

// Global Chart Defaults
Chart.defaults.font.size = 16;

export interface ChartTheme {
	text: string;
	muted: string;
	grid: string;
}

/**
 * Resolve chart colors from the active Starlight theme. Canvas rendering cannot
 * use CSS variables directly, so the values are read from the document.
 */
export function getChartTheme(): ChartTheme {
	if (typeof document === 'undefined') {
		return { text: '#000000', muted: '#666666', grid: 'rgba(0, 0, 0, 0.1)' };
	}

	const styles = getComputedStyle(document.documentElement);
	const read = (token: string, fallback: string) => styles.getPropertyValue(token).trim() || fallback;

	return {
		text: read('--sl-color-white', '#000000'),
		muted: read('--sl-color-gray-3', '#666666'),
		grid: read('--sl-color-gray-6', 'rgba(128, 128, 128, 0.2)')
	};
}

/** Run a callback whenever the Starlight theme (light/dark) changes. */
export function onThemeChange(callback: () => void) {
	if (typeof window === 'undefined') return;

	let currentTheme = document.documentElement.dataset.theme;

	new MutationObserver(() => {
		const nextTheme = document.documentElement.dataset.theme;
		if (nextTheme === currentTheme) return;
		currentTheme = nextTheme;
		callback();
	}).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}

export function parseCSV(csvText: string) {
	const lines = csvText.trim().split('\n');
	if (lines.length === 0) return [];

	const headers = lines[0].split(',').map((h) => h.trim());
	return lines.slice(1).map((line) => {
		const values = line.split(',');
		return headers.reduce(
			(obj, header, index) => {
				obj[header] = values[index] ? values[index].trim() : null;
				return obj;
			},
			{} as Record<string, string | null>
		);
	});
}
