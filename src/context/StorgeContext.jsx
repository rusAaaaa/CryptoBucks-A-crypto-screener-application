// context/StrongeContext.jsx

import { createContext, useContext, useEffect, useState } from "react";
import { CryptoContext } from "./CryptoContext";

export const StrongeContext = createContext({});

export const StrongeProvider = ({ children }) => {
  const [allCoins, setAllCoins] = useState([]);
  const [savedData, setSavedData] = useState([]);

  const { currency, sortBy } = useContext(CryptoContext);

  // Сохраняем новую монету в localStorage
  const saveCoin = (coinId) => {
    const oldCoins = JSON.parse(localStorage.getItem("coins")) || [];
    if (oldCoins.includes(coinId)) return;

    const newCoins = [...oldCoins, coinId];
    setAllCoins(newCoins);
    localStorage.setItem("coins", JSON.stringify(newCoins));
    getSavedData(newCoins);
  };

  // Удаляем монету из localStorage
  const removeCoin = (coinId) => {
    const oldCoins = JSON.parse(localStorage.getItem("coins")) || [];
    const newCoins = oldCoins.filter((coin) => coin !== coinId);
    setAllCoins(newCoins);
    localStorage.setItem("coins", JSON.stringify(newCoins));
    getSavedData(newCoins);
  };

  // Получаем сохранённые монеты с сервера CoinGecko
  const getSavedData = async (coinList = allCoins) => {
    if (!coinList.length) return;

    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&ids=${coinList.join(
          ","
        )}&order=${sortBy}&sparkline=false&price_change_percentage=1h,24h,7d`
      );
      const data = await res.json();
      setSavedData(data);
    } catch (error) {
      console.error("Ошибка при загрузке данных:", error);
    }
  };

  const resetSavedResult = () => {
    getSavedData();
  };

  useEffect(() => {
    if(allCoins.length > 0){
      getSavedData(allCoins)
    }else{
      setSavedData()
    }
  }, [allCoins])

  // Инициализация из localStorage при монтировании
  useEffect(() => {
    const storedCoins = JSON.parse(localStorage.getItem("coins")) || [];
    setAllCoins(storedCoins);

    if (storedCoins.length > 0) {
      getSavedData(storedCoins);
    }
  }, [currency, sortBy]); // Перезагружать данные, если изменились параметры

  return (
    <StrongeContext.Provider
      value={{
        saveCoin,
        removeCoin,
        allCoins,
        savedData,
        resetSavedResult,
      }}
    >
      {children}
    </StrongeContext.Provider>
  );
};
