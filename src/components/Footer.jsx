import { MapPin, Phone, Mail } from "lucide-react";


export default function Footer() {
return (
<footer className="bg-black border-t border-white/10 mt-auto">
<div className="max-w-7xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3 text-gray-400">
<div>
<h3 className="text-xl font-semibold text-white mb-3">BeCafe</h3>
<p className="text-sm">
An aesthetic cafe experience blending premium brews with modern design.
</p>
</div>


<div>
<h4 className="text-lg font-semibold text-white mb-3">Contact</h4>
<ul className="space-y-2 text-sm">
<li className="flex items-center gap-2"><MapPin size={16}/> Mumbai, India</li>
<li className="flex items-center gap-2"><Phone size={16}/> +91 98765 43210</li>
<li className="flex items-center gap-2"><Mail size={16}/> hello@becafe.com</li>
</ul>
</div>


<div>
<h4 className="text-lg font-semibold text-white mb-3">Opening Hours</h4>
<p className="text-sm">Mon – Fri: 9 AM – 10 PM</p>
<p className="text-sm">Sat – Sun: 10 AM – 11 PM</p>
</div>
</div>


<div className="text-center text-xs text-gray-500 py-4 border-t border-white/10">
© 2025 BeCafe. All rights reserved.
</div>
</footer>
);
}