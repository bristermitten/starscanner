import { useSearchParams } from "react-router";

export default function SearchSummary() {
  const [searchParams, setSearchParams] = useSearchParams();

  return (
    <div className="flex border border-white rounded-xl bg-black/50 backdrop-blur-sm w-[80dvw] p-5">
      <span className="text-lg">
        {searchParams.get("src")} -&gt; {searchParams.get("to")}
      </span>
    </div>
  );
}
