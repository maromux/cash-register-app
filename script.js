let price = 1.87;

const currencyUnits = [
  ["ONE HUNDRED", 100],
  ["TWENTY", 20],
  ["TEN", 10],
  ["FIVE", 5],
  ["ONE", 1],
  ["QUARTER", 0.25],
  ["DIME", 0.1],
  ["NICKEL", 0.05],
  ["PENNY", 0.01],
];

let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100],
];

document.getElementById("purchase-btn").addEventListener("click", function () {
  const cashValue = parseFloat(document.getElementById("cash").value);

  if (isNaN(cashValue) || cashValue < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }

  if (cashValue === price) {
    document.getElementById("change-due").innerText =
      "No change due - customer paid with exact cash";
    return;
  }

  const changeDue = parseFloat((cashValue - price).toFixed(2));
  const result = getChange(changeDue, cid);
  document.getElementById("change-due").innerHTML = formatResult(result);
});

function getChange(changeDue, cid) {
  let change = [];
  let totalCid = parseFloat(
    cid.reduce((sum, curr) => sum + curr[1], 0).toFixed(2)
  );
  let remaining = changeDue;
  let reversedCid = [...cid].reverse();

  for (let i = 0; i < currencyUnits.length; i++) {
    let unitName = currencyUnits[i][0];
    let unitValue = currencyUnits[i][1];
    let drawerAmount = reversedCid[i][1];
    let amountToReturn = 0;

    while (remaining >= unitValue && drawerAmount >= unitValue) {
      remaining = (remaining - unitValue).toFixed(2);
      drawerAmount = (drawerAmount - unitValue).toFixed(2);
      amountToReturn = (parseFloat(amountToReturn) + unitValue).toFixed(2);
    }

    if (amountToReturn > 0) {
      change.push([unitName, parseFloat(amountToReturn)]);
    }
  }

  if (parseFloat(remaining) > 0) {
    return { status: "INSUFFICIENT_FUNDS", change: [] };
  }

  const totalChangeGiven = parseFloat(
    change.reduce((acc, curr) => acc + curr[1], 0).toFixed(2)
  );

  if (totalChangeGiven === totalCid) {
    // Return change only with non-zero values in descending order
    const nonZeroChange = [...change].filter((c) => c[1] > 0);
    return { status: "CLOSED", change: nonZeroChange };
  }

  return { status: "OPEN", change };
}

function formatResult(result) {
  if (result.status === "INSUFFICIENT_FUNDS") {
    return "Status: INSUFFICIENT_FUNDS";
  }

  if (result.status === "CLOSED" || result.status === "OPEN") {
    let lines = [`<strong>Status:</strong> ${result.status}`];
    for (let [unit, amount] of result.change) {
      lines.push(`${unit}: $${amount}`);
    }
    return lines.join("<br>");
  }

  return "Unexpected result";
}
