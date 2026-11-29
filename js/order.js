// Fills a drop-down list with the items from data.js
function fillList(id, list) {
  var html = '<option value="-1">None</option>';
  for (var i = 0; i < list.length; i++) {
    html += '<option value="' + i + '">' + list[i].name + ' (' + list[i].category + ')</option>';
  }
  document.getElementById(id).innerHTML = html;
}

// Adds up the price of the chosen drink and food
function calcTotal() {
  var d = parseInt(document.getElementById("drinkPick").value);
  var size = document.getElementById("drinkSize").value;
  var dq = parseInt(document.getElementById("drinkQty").value);
  var f = parseInt(document.getElementById("foodPick").value);
  var fq = parseInt(document.getElementById("foodQty").value);
  if (isNaN(dq)) { dq = 0; }
  if (isNaN(fq)) { fq = 0; }

  var total = 0;
  var message = "";

  if (d != -1) {
    var price = drinks[d].medium;
    if (size == "small") { price = drinks[d].small; }
    if (price > 0) {
      total = total + price * dq;
    } else {
      message = drinks[d].name + " is not sold in that size.";
    }
  }
  if (f != -1) {
    total = total + foods[f].price * fq;
  }

  var html = "Estimated total: <strong>&#8369;" + total + "</strong>";
  if (message != "") { html = html + "<br>" + message; }
  document.getElementById("total").innerHTML = html;
}

fillList("drinkPick", drinks);
fillList("foodPick", foods);
document.getElementById("drinkPick").value = "0";
document.getElementById("foodPick").value = "0";
calcTotal();
