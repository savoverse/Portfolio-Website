async function fetchCrypto() {
  let res = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd");
  let data = await res.json();
  displayData(data);
}

function displayData(data) {
  let table = document.getElementById("crypto-table");
  table.innerHTML = "";
  data.slice(0, 10).forEach(coin => {
    let row = `
      <tr>
        <td>${coin.name}</td>
        <td>$${coin.current_price}</td>
        <td style="color:${coin.price_change_percentage_24h > 0 ? 'lime' : 'red'};">
          ${coin.price_change_percentage_24h.toFixed(2)}%
        </td>
      </tr>`;
    table.innerHTML += row;
  });
}
fetchCrypto();
