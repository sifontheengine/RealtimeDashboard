export async function fetchCryptoData() {
    try{
        const response = await fetch(
            "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum"
        );

        const data = await response.json();

        return data;
    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
}