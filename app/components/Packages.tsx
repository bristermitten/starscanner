export default function Packages() {
  return;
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
  </div>;
}
