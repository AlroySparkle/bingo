const bingoNumbers: number[] = Array.from(Array(75)).map(
  (_, index) => index + 1,
);

function shuffle(array: Array<number>) {
  let currentIndex = array.length;
  // While there remain elements to shuffle...
  while (currentIndex != 0) {
    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }
}

function shuffleArray(array: Array<number>): number[] {
  const currentColumn = [...array];
  shuffle(currentColumn);
  return currentColumn;
}

const shuffledNumbers = shuffleArray(bingoNumbers);

const shuffledColumns = Array.from(Array(5)).map((_, index) => {
  const start = index * 15;
  const end = (index + 1) * 15;
  const currentColumn = shuffleArray(bingoNumbers.slice(start, end));
  return currentColumn;
});

export { shuffledNumbers as bingoNumbers, shuffledColumns as bingoCard };
