let count = 0;
const interval = setInterval(() => {
  count++;
  if (count < 10) {
    console.log("Hello World!", count);
  } else {
    console.log("Still going..., count:", count); //it will continue if not stopped after 10 times using clearInterval
    clearInterval(interval); // Stop the interval after 10 times
  }
}, 1000);
