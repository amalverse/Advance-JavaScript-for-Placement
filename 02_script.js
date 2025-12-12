//Performation Optimization

//debouncing- a technique to limit the rate at which a function is executed.
//It ensures that a function is only called after a certain period of inactivity.

/*
function debounce(func, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(func, delay);
  };
}

document.querySelector("input").addEventListener(
  "input",
  debounce(function () {
    console.log("Hey");
  }, 2000)
);

*/

//Throttle - a technique to limit the rate at which a function is executed.
//It ensures that a function is only called at most once in a specified time interval.

/*
function throttle(func, limit) {
  let timer = 0;
  return function () {
    const now = Date.now();
    if (now - timer > limit) {
      timer = now;
      func();
    }
  };
}

document.querySelector("input").addEventListener(
  "input",
  throttle(function () {
    console.log("Hey");
  }, 1000)
);

*/
