const BASE_URL = "https://api.coingecko.com/api/v3";


export const fetchCrypto = async () =>{
    const response = await fetch(`${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false`)
    if (!response.ok) {
        throw new Error("Failed to fetch data")
    }
    const data = response.json();
    return data;
}




export const fetchCoinData = async (id) =>{
    const response = await fetch(`${BASE_URL}/coins/${id}?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false`)
    if (!response.ok) {
        throw new Error("Failed to fetch Coin data")
    }
    const data = response.json();
    return data;
}



export const fetchChartData = async (id) => {
  const response = await fetch(
    `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=7`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch chart data");
  }
  return response.json();
};