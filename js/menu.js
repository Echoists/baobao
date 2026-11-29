// Shows the items on the page. Runs again when the search box,
// category list or sort list changes.
function showItems() {
  var text = document.getElementById("search").value.toLowerCase();
  var category = document.getElementById("category").value;
  var sortBy = document.getElementById("sort").value;
  var list = [];

  // Search and filter
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    var words = item.name + " " + item.category;
    if (item.desc) { words = words + " " + item.desc; }
    words = words.toLowerCase();
    if ((category == "All" || item.category == category) && words.indexOf(text) != -1) {
      list.push(item);
    }
  }

  // Sort
  list.sort(function (a, b) {
    if (sortBy == "low") { return startPrice(a) - startPrice(b); }
    if (sortBy == "high") { return startPrice(b) - startPrice(a); }
    if (a.name < b.name) { return -1; }
    if (a.name > b.name) { return 1; }
    return 0;
  });

  // Build the cards
  var html = "";
  for (var j = 0; j < list.length; j++) {
    html += '<div class="col-md-6 col-lg-4"><div class="card h-100"><div class="card-body">';
    html += '<h2 class="card-title h5">' + list[j].name + '</h2>';
    if (list[j].desc) {
      html += '<p class="card-text">' + list[j].desc + '</p>';
    }
    html += '<p class="price mb-0">' + priceText(list[j]) + ' <span class="badge bg-secondary">' + list[j].category + '</span></p>';
    html += '</div></div></div>';
  }
  if (list.length == 0) {
    html = "<p>Nothing matches. Clear the search or pick another category.</p>";
  }

  document.getElementById("items").innerHTML = html;
  document.getElementById("count").innerHTML = list.length + " items shown";
}

showItems();
