function fifo(pages, capacity) {
  let frames = [];
  let pageFaults = 0;
  let pointer = 0;
  let step = 1;

  for (let page of pages) {
    if (!frames.includes(page)) {
      if (frames.length < capacity) {
        frames.push(page);
      } else {
        frames[pointer] = page;
        pointer = (pointer + 1) % capacity;
      }
      pageFaults++;
    }
    console.log(`Step ${step++}: Frames = [${frames.join(", ")}]`);
  }

  console.log(`Total Page Faults = ${pageFaults}`);
}

 const pages = [1, 3, 0, 3, 5, 6, 3];
const capacity = 3;

fifo(pages, capacity);
