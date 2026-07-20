const LANGUAGE_COLORS: Record<string, string> = {
    TypeScript: '#3178c6',
    JavaScript: '#f1e05a',
    Python: '#3572A5',
    Go: '#00ADD8',
    Rust: '#dea584',
    Java: '#b07219',
    'C++': '#f34b7d',
    C: '#555555',
    Ruby: '#701516',
    PHP: '#4F5D95',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Shell: '#89e051',
    Vue: '#41b883',
    Swift: '#F05138',
    Kotlin: '#A97BFF',
};

export const getLanguageColor = (language: string | null): string => {
    if (!language) return '#94a3b8';
    return LANGUAGE_COLORS[language] ?? '#94a3b8';
};
