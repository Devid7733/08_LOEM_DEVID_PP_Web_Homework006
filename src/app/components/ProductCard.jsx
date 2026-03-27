import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
function formatPrice(price) {
  const numericPrice = Number(price);

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(numericPrice);
}

export default function ProductCard({ title, price, image, description }) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white ">
      <div className="relative ">
        <Image
          src={image}
          alt={title}
          width={900}
        height={720}
          className="h-72 w-full object-cover"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase text-white ">
          New
        </span>

        <div className="absolute left-4 top-14 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700 ">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>4.9</span>
        </div>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className=" font-extrabold uppercase text-[10px] text-blue-600">
              Flagship Series
            </p>
            <h2 className="font-extrabold text-2xl text-slate-900">
              {title}
            </h2>
          </div>

          <p className=" text-2xl font-extrabold text-slate-900">
            {formatPrice(price)}
          </p>
        </div>

        <p className="line-clamp-2 text-base leading-8 text-slate-500">
          {description}
        </p>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 font-bold text-white  hover:bg-slate-800"
        >
          <span>View Product</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
