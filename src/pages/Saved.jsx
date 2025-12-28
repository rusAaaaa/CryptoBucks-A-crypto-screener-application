import React, { useContext } from "react";
import { Link, Outlet } from "react-router-dom";
import { StrongeContext } from "../context/StorgeContext";
import { CryptoContext } from "../context/CryptoContext";

const SaveBtn = ({ data }) => {
  const { saveCoin, allCoins, removeCoin } = useContext(StrongeContext);
  const isSaved = allCoins.includes(data.id);

  const handleClick = (e) => {
    e.preventDefault();
    isSaved ? removeCoin(data.id) : saveCoin(data.id);
  };

  return (
    <button
      onClick={handleClick}
      className="outline-none border-none bg-transparent cursor-pointer"
      title={isSaved ? "Remove from saved" : "Save coin"}
    >
      <svg
        className={`w-6 h-6 transition-colors ${
          isSaved ? "fill-cyan" : "fill-gray-300"
        } hover:fill-cyan`}
        viewBox="0 0 30 30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M15 2l3.6 9h9l-7.3 5.3 2.8 9.7L15 22l-8.1 4 2.8-9.7L2 11h9z" />
      </svg>
    </button>
  );
};

const Saved = () => {
  const { savedData, resetSavedResult } = useContext(StrongeContext);
  const { currency } = useContext(CryptoContext);

  const isLoading = !savedData || savedData.length === 0;

  return (
    <section className="w-[80%] h-full flex flex-col mt-16 mb-24 relative">
      <div className="w-full min-h-[60vh] py-8 border border-gray-100 rounded">
        <div className="flex justify-end px-4 -mt-8 mb-4">
          <button
            onClick={resetSavedResult}
            className="flex items-center gap-2 text-cyan hover:underline"
            title="Reset Saved"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 16c1.67 0 3-1.33 3-3s-1.33-3-3-3-3 1.33-3 3 1.33 3 3 3zm8.82-4.81a8.94 8.94 0 00-1.35-3.22 9.05 9.05 0 00-2.43-2.43 8.95 8.95 0 00-3.22-1.35 9.03 9.03 0 00-1.83-.18V2L8 5l3.97 3V6a6.99 6.99 0 014.94 2.09 7 7 0 011.89 4.91c0 1.54-.5 2.97-1.34 4.13A7 7 0 1112 5.04V3a9.03 9.03 0 019 9c0 .62-.06 1.23-.18 1.81z" />
            </svg>
            Reset
          </button>
        </div>

        {/* Loader */}
        {isLoading ? (
          <div className="flex items-center justify-center h-48">
            <div
              className="w-8 h-8 border-4 border-cyan rounded-full border-b-gray-200 animate-spin"
              role="status"
            />
            <span className="ml-2 text-cyan">please wait...</span>
          </div>
        ) : (
          <table className="w-full table-auto text-sm">
            <thead className="text-gray-600 font-medium border-b border-gray-100">
              <tr>
                <th className="py-2">Asset</th>
                <th className="py-2">Name</th>
                <th className="py-2">Price</th>
                <th className="py-2">Total Volume</th>
                <th className="py-2">Market Cap Change</th>
                <th className="py-2">1H</th>
                <th className="py-2">24H</th>
                <th className="py-2">7D</th>
              </tr>
            </thead>
            <tbody>
              {savedData.map((data) => (
                <tr
                  key={data.id}
                  className="text-center border-b border-gray-100 hover:bg-gray-50 last:border-none"
                >
                  <td className="py-4 flex items-center justify-center gap-2">
                    <SaveBtn data={data} />
                    <img src={data.image} alt={data.name} className="w-5 h-5" />
                    <Link
                      to={`/${data.id}`}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      {data.symbol.toUpperCase()}
                    </Link>
                  </td>
                  <td className="py-4">
                    <Link to={`/${data.id}`} className="hover:underline">
                      {data.name}
                    </Link>
                  </td>
                  <td className="py-4">
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency,
                    }).format(data.current_price)}
                  </td>
                  <td className="py-4">{data.total_volume}</td>
                  <td className="py-4">
                    {data.market_cap_change_percentage_24h?.toFixed(2)}%
                  </td>
                  <td
                    className={`py-4 ${
                      data.price_change_percentage_1h_in_currency > 0
                        ? "text-green"
                        : "text-red"
                    }`}
                  >
                    {data.price_change_percentage_1h_in_currency?.toFixed(2)}%
                  </td>
                  <td
                    className={`py-4 ${
                      data.price_change_percentage_24h_in_currency > 0
                        ? "text-green"
                        : "text-red"
                    }`}
                  >
                    {data.price_change_percentage_24h_in_currency?.toFixed(2)}%
                  </td>
                  <td
                    className={`py-4 ${
                      data.price_change_percentage_7d_in_currency > 0
                        ? "text-green"
                        : "text-red"
                    }`}
                  >
                    {data.price_change_percentage_7d_in_currency?.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Outlet />

      <div>
        <span className="bg-gray-900 px-2 py-1 rounded-md text-cyan font-medium text-sm shadow-md">
          Realtime Data Powerred by{" "}
          <a
            className="text-cyan-400 font-bold hover:underline"
            href="https://www.coingecko.com"
            target="_blank"
            rel="noreferrer"
          >
            CoinGecko
          </a>
        </span>

        <footer className="w-full mt-8 border-t border-gray-700 pt-4 text-center text-sm text-cyan">
  <p>
    Realtime crypto data powered by 
    <a href="https://www.coingecko.com" className="text-cyan-400 font-semibold ml-1 hover:underline">
      CoinGecko
    </a>
  </p>
  <p className="mt-1">
    Explore projects:{" "}
    <a href="https://bitcoin.org" className="hover:underline text-cyan-400 mx-1">Bitcoin</a> |
    <a href="https://ethereum.org" className="hover:underline text-cyan-400 mx-1">Ethereum</a> |
    <a href="https://ripple.com/xrp/" className="hover:underline text-cyan-400 mx-1">XRP</a>
  </p>
</footer>

      </div>
    </section>
  );
};

export default Saved;
