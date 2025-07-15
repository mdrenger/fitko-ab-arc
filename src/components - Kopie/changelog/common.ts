
export const formatReleaseDate = (releaseDate: Date): string => {
    return releaseDate.toLocaleDateString("de", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export const releaseAnchorLink = (changelogEntry: ChangelogEntry): string => {
    let anchorLink = changelogEntry.name + '_' + changelogEntry.version;
    return anchorLink
        .replaceAll(' ', '-')
        .replaceAll('.', '-')
        .toLowerCase();
}