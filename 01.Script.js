//Module Pattern
//IIFE

/*
let Bank = (function () {
  let bankBalance = 12000;

  function checkBalance() {
    console.log(bankBalance);
  }

  function setBalance(val) {
    bankBalance += val;
    console.log(bankBalance);
  }

  function withdraw(val) {
    if (val <= bankBalance) {
      bankBalance = bankBalance - val;
      console.log(bankBalance);
    }
  }

  return {
    checkBalance,
    setBalance,
    withdraw,
  };
})();

Bank.checkBalance();
Bank.setBalance(8000);
Bank.checkBalance();
Bank.withdraw(5000);
Bank.checkBalance();
*/

//Factory Function Pattern

/*
function createProduct(name, price) {
  let stock = 10;
  return {
    name,
    price,
    checkStock() {
      console.log(stock);
    },
    buy(qty) {
      if (qty <= stock) {
        stock -= qty;
        console.log(`${qty} pieces booked - ${stock} pieces left`);
      } else {
        console.log(`we have only ${stock} pieces currently`);
      }
    },
    refill(qty) {
      stock += qty;
      console.log(`refilled the stock - ${stock} pieces now.`);
    },
  };
}

let iphone = createProduct("iphone", 70000);
iphone.checkStock();
iphone.buy(6);

let kitkat = createProduct("kitkat", 10);
kitkat.checkStock();
kitkat.buy(5);
kitkat.refill(5);
kitkat.checkStock();
*/

//Observer Pattern

class YoutubeChannel {
  constructor() {
    this.suscribers = [];
  }

  suscribe(user) {
    this.suscribers.push(user);
    user.update(`You have subscribed the channel.`);
  }
  unsuscribe(user) {
    this.suscribers = this.suscribers.filter((sub) => sub !== user);
    user.update(`You have unsubscribed the channel.`);
  }
  notify(massage) {
    this.suscribers.forEach((sub) => sub.update(massage));
  }
}

class User {
  constructor(name) {
    this.name = name;
  }
  update(data) {
    console.log(`${this.name}, ${data}`);
  }
}

let AmalXD = new YoutubeChannel();

let user1 = new User("Harsh");
let user2 = new User("Sidhant");

AmalXD.suscribe(user1);
AmalXD.suscribe(user2);

AmalXD.notify("New Video is live...");
AmalXD.unsuscribe(user2);
AmalXD.notify("New Video is live...");
