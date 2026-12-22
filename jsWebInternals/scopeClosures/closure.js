function makeBox() {
  let value = 0;
  return {
    set(v) { value = v; },
    get()  { return value; },
  };
}

const box = makeBox();
box.set(42);
box.get(); // 42  ← set and get share one value

// functions can remember the room where it was created