export default function About() {
return (
<section
className="min-h-screen bg-cover bg-center relative"
style={{
backgroundImage:
"url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
}}
>
<div className="absolute inset-0 bg-black/75"></div>


<div className="relative max-w-5xl mx-auto px-6 py-24">
<h2 className="text-3xl md:text-4xl font-bold mb-6">About BeCafe</h2>


<p className="text-gray-300 mb-4">
BeCafe was founded with a simple idea — to create a space where people can
slow down, disconnect from daily stress, and enjoy thoughtfully crafted
coffee in a calming environment. We believe coffee is not just a drink,
but an experience.
</p>


<p className="text-gray-300 mb-4">
Our beans are ethically sourced from trusted farms and roasted to
perfection to bring out rich flavors and aromas. Every cup served at
BeCafe reflects our passion for quality, consistency, and craftsmanship.
</p>


<p className="text-gray-300 mb-6">
From minimalist interiors to soft lighting and curated music, every
detail at BeCafe is designed to offer a warm, aesthetic, and welcoming
atmosphere — whether you're working, relaxing, or catching up with
friends.
</p>


<div className="grid sm:grid-cols-2 gap-6 mt-8">
<div className="bg-white/5 p-6 rounded-2xl">
<h3 className="text-xl font-semibold text-pink-400 mb-2">
Our Vision
</h3>
<p className="text-sm text-gray-300">
To become a go-to destination for coffee lovers seeking comfort,
creativity, and community.
</p>
</div>


<div className="bg-white/5 p-6 rounded-2xl">
<h3 className="text-xl font-semibold text-pink-400 mb-2">
Why Choose Us
</h3>
<p className="text-sm text-gray-300">
Premium coffee, aesthetic ambiance, friendly service, and a peaceful
environment that keeps customers coming back.
</p>
</div>
</div>
</div>
</section>
);
}