//callstack

function a() {
  console.log("a");
}

function b() {
  a();
  console.log("b");
}

function c() {
  b();
  console.log("c");
}

c();

//another stack
function a() {
  b();
  console.log("a");
}

function b() {
  c();
  console.log("b");
}

function c() {
  console.log("c");
}

a();
