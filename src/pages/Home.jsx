export default function Home() {
return (
<section
className="h-screen flex items-center justify-center bg-cover bg-center relative"
style={{
backgroundImage:
"url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb')",
}}
>
<div className="absolute inset-0 bg-black/70"></div>
<div className="relative text-center px-6">
<h2 className="text-4xl md:text-6xl font-bold mb-4">Welcome To BeCafe</h2>
<p className="max-w-xl mx-auto text-gray-300">
A place to share dreams, plan the future, and enjoy a perfect cup of coffee together.
</p>
</div>
</section>
);
}