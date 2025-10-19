let orders = [
    ["tea", "espresso", "latte"],
    ["muffin", "croissant", "bagel"]
  ];
  
  console.log(orders[0]);
  console.log(orders[1]);
  
  console.log(orders[0].length);
  console.log(orders[1].length);
  
  console.log(orders[0][0]);
  console.log(orders[0][2]);
  console.log(orders[1][1]);
  
  let row = 0;
  let item = 1;
  console.log(orders[row][item]);
  
  for (let i = 0; i < orders[0].length; i++) {
    console.log(orders[0][i]);
  }
  
  orders[0].push("flat white");
  console.log(orders[0].length);
  
  let drinkRow = 0;
  let drinkItem = orders[0].length - 1;
  console.log(orders[drinkRow][drinkItem]);