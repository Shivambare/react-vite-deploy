export default function Menu() {
const items = [
{
name: "Cappuccino",
image: "https://tse3.mm.bing.net/th/id/OIP.EM8wEZ9oxYTtHX3L6_gQ9gHaEq?pid=Api&P=0&h=180",
desc: "Smooth espresso with steamed milk foam",
},
{
name: "Espresso",
image: "https://tse4.mm.bing.net/th/id/OIP._4Jq31VTsIIFsYBkqM18kQHaE8?pid=Api&P=0&h=180",
desc: "Strong and rich coffee shot",
},
{
name: "Latte",
image: "https://tse3.mm.bing.net/th/id/OIP.OI6DeLhGlE1T-CeW0u2dDQHaER?pid=Api&P=0&h=180",
desc: "Creamy milk blended with espresso",
},
{
name: "Mocha",
image: "https://tse3.mm.bing.net/th/id/OIP.k6HrjsWU1C995rHH4dQVmAHaF1?pid=Api&P=0&h=180",
desc: "Chocolate flavored espresso delight",
},
];


return (
<section className="max-w-7xl mx-auto px-6 py-24">
<h2 className="text-3xl font-bold mb-10 text-center">Our Menu</h2>


<div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
{items.map((item, i) => (
<div
key={i}
className="rounded-2xl overflow-hidden bg-white/5 hover:bg-[#00ffd5]/20 transition duration-300 hover:scale-105"
>
<img
src={item.image}
alt={item.name}
className="h-48 w-full object-cover"
/>


<div className="p-5">
<h3 className="text-xl font-semibold text-pink-400">
{item.name}
</h3>
<p className="text-sm text-gray-300 mt-1">{item.desc}</p>
</div>
</div>
))}
</div>
</section>
);
}