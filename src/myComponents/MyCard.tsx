import { useEffect, useState } from "react";
import "./cardDesign.css";
import { bingoNumbers, bingoCard } from "./bingoItems";
export default function MyCard() {
  const [myChoices, setMyChoices] = useState(
    Array.from(Array(5)).map((_, group_index) =>
      Array.from(Array(5)).map((_, item_index) => {
        return group_index == item_index && item_index == 2 ? true : false;
      }),
    ),
  );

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
            key={`card-${bingoCard[col][row]}`}
            id={`card_${bingoCard[col][row]}`}
            onClick={() => {
              if (!(col == row && row == 2)) {
                setMyChoices((prev) =>
                  prev.map((choice_row, r_index) =>
                    choice_row.map((choice_col, c_index) =>
                      r_index === col && c_index === row
                        ? !choice_col
                        : choice_col,
                    ),
                  ),
                );
              }
            }}
          >
            {row == col && row == 2
              ? "FREE"
              : myChoices[col][row]
                ? bingo_letters[col]
                : bingoCard[col][row]}
          </div>
        )),
      )}
    </div>
  );
}
