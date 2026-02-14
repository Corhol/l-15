const table = document.createElement("table");

function createTD(item) {
  const td = document.createElement("td");
  td.textContent = item;
  return td;
}

function createTH(item) {
  const th = document.createElement("th");
  th.textContent = item;
  return th;
}

function createhead() {
  const th = document.createElement("tr");
  th.append(createTH("name"));
  th.append(createTH("height"));
  th.append(createTH("mass"));
  th.append(createTH("hair_color"));
  th.append(createTH("gender"));
  return th;
}

function createrow(obj) {
  const tr = document.createElement("tr");
  tr.append(createTD(obj.name));
  tr.append(createTD(obj.height));
  tr.append(createTD(obj.mass));
  tr.append(createTD(obj.hair_color));
  tr.append(createTD(obj.gender));
  return tr;
}

async function request() {
  const data = await fetch("https://swapi.info/api/people");
  const people = await data.json();
  table.append(createhead());
  people.forEach(function (item) {
    table.append(createrow(item));
    document.body.append(table);
  });
}

request();
