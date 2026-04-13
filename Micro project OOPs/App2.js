class MobileShop {
  constructor() {
    this.mobile = [];
  }

  addNewMobile(mobile) {
    this.mobile.push(mobile);
  }

  listAllMobile() {
    this.mobile.forEach(function (mb, index) {
      console.log(
        `  ${index + 1} ) ${mb.brand} - ${mb.model} - ${mb.color} - ${mb.price}`,
      );
    });
  }
}

class Mobile {
  constructor(brand, model, price, color) {
    this.id = Math.floor(Math.random() * 10000);
    this.brand = brand;
    this.model = model;
    this.color = color;
    this.price = price;
    this.sims = [];
  }
  getMobileInfo() {
    console.log(`${this.brand} - ${this.model} = ${this.price} -${this.color}`);
  }

  InsertSim(sim) {
    if (this.sims.length == 2) {
      console.log("Sorry you already have 2 sims installed.");
      return;
    }
    this.sims.push(sim);
  }
}

class Sim {
  constructor(brand, balance) {
    this.brand = brand;
    this.balance = balance;
  }

  addBalance(balance) {
    if (balance < 0) {
      console.log("Balance should be greater than 0");
      return;
    }
    this.balance += balance;
  }
}

let myMobileShop = new MobileShop();
let iphone = new Mobile("iphone", "17 Pro Max", 1509999, "white");
let airtel = new Sim("airtel", 399);

iphone.InsertSim(airtel);
myMobileShop.addNewMobile(iphone);
