//map

//Make your own map function
const arr = [1, 2, 3, 4, 5];

function myMap(arr, callback) {
  let newarr = [];
  for (let index = 0; index < arr.length; index++) {
    newarr.push(callback(arr[index], index, arr));
  }
  //   console.log(newarr);
  return newarr;
}

myMap(arr, function (val) {
  return val + 2;
});
