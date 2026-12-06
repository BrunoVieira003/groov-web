export function formatCount(count: number | undefined, singular: string, plural = `${singular}s`) {
    const value = count ?? 0
    return `${value} ${value === 1 ? singular : plural}`
}
