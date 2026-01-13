import React, { useEffect, useState } from "react";
import "./cardDesign.css";
export default function MyCard() {
  const [myChoices, setMyChoices] = useState(
    Array.from(Array(5)).map((_, group_index) =>
      Array.from(Array(5)).map((_, item_index) => {
        return group_index == item_index && item_index == 2 ? true : false;
      })
    )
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
  const selected_balls = Array.from(Array(75)).map((__, idnex_item) => {
    return idnex_item;
  });
  useEffect(() => {
    shuffle(selected_balls);
  }, []);
  const items = Array.from(Array(5)).map((_, index_group) => {
    const myArray = Array.from(Array(15)).map((__, idnex_item) => {
      return idnex_item + 1 + index_group * 15;
    });
    useEffect(() => {
      shuffle(myArray);
    }, []);
    return myArray;
  });
  const cell_background: { [index: number]: string } = {
    0: "hsl(0, 100%, 50%)", // dark red
    1: "hsl(42, 100%, 50%)", // dark yellow/amber
    2: "hsl(146, 100%, 40%)", // dark green
    3: "hsl(221, 100%, 50%)", // dark blue
    4: "hsl(330, 100%, 50%)", // dark pink/magenta
  };
  const bingo_letters = Array.from("BINGO");
  return (
    <div className="grid grid-cols-5 grid-rows-6 gap-0.5 bg-white border-2 border-white">
      {bingo_letters.map((col, index) => (
        <div
          className="bingo-component bingo-header"
          key={`header-${col}`}
          id={`card_header_${col}`}
          style={{ backgroundColor: cell_background[index] }}
        >
          {col}
        </div>
      ))}
      {[0, 1, 2, 3, 4].map((row: number) =>
        [0, 1, 2, 3, 4].map((col: number) => (
          <div
            className={`bingo-component`}
            style={{ backgroundColor: cell_background[col] }}
            key={`card-${row}-${col}`}
            id={`card_${row}${col}`}
            onClick={() => {
              if (!(col == row && row == 2)) {
                setMyChoices((prev) =>
                  prev.map((choice_row, r_index) =>
                    choice_row.map((choice_col, c_index) =>
                      r_index === col && c_index === row
                        ? !choice_col
                        : choice_col
                    )
                  )
                );
              }
            }}
          >
            {row == col && row == 2
              ? "FREE"
              : myChoices[col][row]
              ? bingo_letters[col]
              : items[col][row]}
          </div>
        ))
      )}
    </div>
  );
}
