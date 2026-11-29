// Picks a drink that fits the mood and budget, then a food from the chosen group.
function findDrink() {
  var mood = document.getElementById("q1").value;
  var budget = parseInt(document.getElementById("q2").value);
  var foodType = document.getElementById("q3").value;

  var pick = null;
  var cheapest = null;
  for (var i = 0; i < drinks.length; i++) {
    if (drinks[i].category == mood) {
      if (cheapest == null || startPrice(drinks[i]) < startPrice(cheapest)) {
        cheapest = drinks[i];
      }
      if (pick == null && startPrice(drinks[i]) <= budget) {
        pick = drinks[i];
      }
    }
  }

  var note = "";
  if (pick == null) {
    pick = cheapest;
    note = "<p>Nothing in that group fits your budget, so here is the cheapest one.</p>";
  }

  var food = foods[0];
  for (var j = 0; j < foods.length; j++) {
    if (foods[j].category == foodType) {
      food = foods[j];
      break;
    }
  }

  var html = '<div class="alert alert-success">';
  html += '<h2 class="h5">Your match</h2>' + note;
  html += '<p><strong>' + pick.name + '</strong> (' + pick.category + ')<br>' + priceText(pick) + '</p>';
  html += '<p class="mb-0"><strong>' + food.name + '</strong><br>' + food.desc + '<br>' + priceText(food) + '</p>';
  html += '</div>';
  document.getElementById("result").innerHTML = html;
}
