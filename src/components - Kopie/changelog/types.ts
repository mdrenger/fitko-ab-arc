
interface ChangelogEntry {
    releases: {
        test: string;
        prod?: string;
        stage?: string;
    },
    name: string;
    version: string;
    notes: string[];
}