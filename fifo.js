function fifoPageReplacement() {
    const pages = [1, 3, 0, 3, 5, 6, 3];
    const capacity = 3;
    const frames = [];
    let pageFaults = 0;

    for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        if (!frames.includes(page)) {
            if (frames.length === capacity) frames.shift();
            frames.push(page);
            pageFaults++;
        }
        console.log(`Step ${i + 1}: Frames = [${frames.join(", ")}]`);
    }

    console.log(`\nTotal Page Faults: ${pageFaults}`);
}

fifoPageReplacement();
