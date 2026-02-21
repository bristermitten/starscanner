import { useState } from "react";
import Header from "~/components/Header";
import { SearchBar } from "~/components/SearchBar";

export default function SearchResults({ from, to, max_awake }) {
  const [packages, setPackages] = useState([
    { name: "Budget", description: "Won't cost you an arm *and* a leg" },
    { name: "Sightseer", description: "Take in the sights of the galaxy" },
    {
      name: "Generational",
      description:
        "No cryo included, a lovely gift for your great-great grandchildren!",
    },
  ]);

  return (
    <div
      style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}
    >
      <div style={{ flex: 1 }}>
        <Header />
      </div>
      <div className="flex-1 mx-auto my-10">
        <SearchBar />
      </div>
      <div className="flex-5 border border-white rounded-xl w-[80dvw] ml-auto mr-auto mb-15 p-5 bg-black/10 backdrop-blur-[6px]">
        <h1 className="text-2xl mb-3">
          Packages for {from} to {to}
        </h1>

        <div className="grid grid-cols-3 grid-flow-col gap-16">
          {packages.map((pkg) => {
            return (
              <div className="border border-gray-400 rounded-sm p-3 bg-black/60 items-center">
                <table className="h-full">
                  <tr>
                    <td valign="top">
                      <h2 className="text-lg">{pkg.name}</h2>
                      <p>{pkg.description}</p>
                      <img className="w-[80%] mx-auto my-2" src="/" />
                    </td>
                  </tr>
                  <td valign="bottom">
                    <div className="border border-gray-400 rounded-3xl py-1 px-3 bg-indigo-600 font-bold mt-auto mb-0 w-fit mx-auto">
                      Find out more
                    </div>
                  </td>
                </table>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
