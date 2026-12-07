function formatYMD(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function getMonthRange(monthAgo: number) {
    const now = new Date();

    let from = new Date(now.getFullYear(), now.getMonth() - monthAgo, 1);
    let to = new Date(now.getFullYear(), now.getMonth() - monthAgo + 1, 0);

    if (monthAgo === 0) return {from: formatYMD(from), to: formatYMD(now), date: from};

    return {from: formatYMD(from), to: formatYMD(to), date: from};
}