function findPath(startPos, endPos, stepCount = 0, path = []) {
  // prevent movement that is "outside" of the board
  if (
    startPos[0] > 7 ||
    startPos[1] > 7 ||
    startPos[0] < 0 ||
    startPos[1] < 0
  ) {
    return;
  }
  // if stepCount is greater than 6
  if (stepCount > 6) {
    return;
  }

  // add starting position before recursion
  let newPath = [...path, startPos];

  // if we have landed at our destination
  if (startPos[0] === endPos[0] && startPos[1] === endPos[1]) {
    return { steps: stepCount, path: newPath };
  }

  // increment stepCount;
  stepCount++;

  const offsets = [
    [2, 1],
    [2, -1],
    [-2, 1],
    [-2, -1],
    [1, 2],
    [-1, 2],
    [1, -2],
    [-1, -2],
  ];

  const dirs = offsets.map(([dx, dy]) => {
    return (
      findPath(
        [startPos[0] + dx, startPos[1] + dy],
        endPos,
        stepCount,
        newPath,
      ) ?? { steps: Infinity }
    );
  });

  return dirs.reduce((shortest, curr) =>
    curr.steps < shortest.steps ? curr : shortest,
  );
}

function knightMoves(startPos, endPos) {
  const results = findPath(startPos, endPos);
  results.path = results.path.map((result) => `[${result.join(", ")}]`);
  console.log(
    `You made it in ${results.steps} moves! Here's your path:\n${results.path.join(" -> ")}`,
  );
}

knightMoves([3, 3], [4, 3]);
