// PC Hardware Components Database
// Shared across all versions

const components = [
    // CPUs
    {type:"CPU",brand:"AMD",name:"Ryzen 9 7950X",price:549.99,socket:"AM5",cores:16,threads:32,tdp:170,tier:"high"},
    {type:"CPU",brand:"AMD",name:"Ryzen 7 7800X3D",price:399.99,socket:"AM5",cores:8,threads:16,tdp:120,tier:"high"},
    {type:"CPU",brand:"AMD",name:"Ryzen 5 7600X",price:229.99,socket:"AM5",cores:6,threads:12,tdp:105,tier:"mid"},
    {type:"CPU",brand:"AMD",name:"Ryzen 9 5950X",price:449.99,socket:"AM4",cores:16,threads:32,tdp:105,tier:"high"},
    {type:"CPU",brand:"Intel",name:"Core i9-13900K",price:589.99,socket:"LGA1700",cores:24,threads:32,tdp:125,tier:"high"},
    {type:"CPU",brand:"Intel",name:"Core i7-13700K",price:409.99,socket:"LGA1700",cores:16,threads:24,tdp:125,tier:"high"},
    {type:"CPU",brand:"Intel",name:"Core i5-13600K",price:319.99,socket:"LGA1700",cores:14,threads:20,tdp:125,tier:"mid"},

    // Motherboards
    {type:"Motherboard",brand:"ASUS",name:"ROG Strix X670E-E",price:499.99,socket:"AM5",chipset:"X670",ramType:"DDR5",formFactor:"ATX",tier:"high",vrm:"excellent"},
    {type:"Motherboard",brand:"MSI",name:"MAG B650 TOMAHAWK",price:249.99,socket:"AM5",chipset:"B650",ramType:"DDR5",formFactor:"ATX",tier:"mid",vrm:"good"},
    {type:"Motherboard",brand:"ASUS",name:"TUF Gaming X570-Plus",price:219.99,socket:"AM4",chipset:"X570",ramType:"DDR4",formFactor:"ATX",tier:"mid",vrm:"good"},
    {type:"Motherboard",brand:"ASUS",name:"ROG Maximus Z790 Hero",price:629.99,socket:"LGA1700",chipset:"Z790",ramType:"DDR5",formFactor:"ATX",tier:"high",vrm:"excellent"},
    {type:"Motherboard",brand:"MSI",name:"PRO Z790-A",price:249.99,socket:"LGA1700",chipset:"Z790",ramType:"DDR5",formFactor:"ATX",tier:"mid",vrm:"good"},
    {type:"Motherboard",brand:"Gigabyte",name:"B760M DS3H",price:129.99,socket:"LGA1700",chipset:"B760",ramType:"DDR4",formFactor:"Micro-ATX",tier:"budget",vrm:"basic"},

    // RAM
    {type:"RAM",brand:"Corsair",name:"Vengeance DDR5 32GB 6000MHz",price:129.99,ramType:"DDR5",speed:6000,capacity:32,tier:"high"},
    {type:"RAM",brand:"G.Skill",name:"Trident Z5 RGB 32GB 6400MHz",price:159.99,ramType:"DDR5",speed:6400,capacity:32,tier:"high"},
    {type:"RAM",brand:"Corsair",name:"Vengeance LPX 32GB 3600MHz",price:79.99,ramType:"DDR4",speed:3600,capacity:32,tier:"mid"},
    {type:"RAM",brand:"Kingston",name:"Fury Beast 16GB 3200MHz",price:49.99,ramType:"DDR4",speed:3200,capacity:16,tier:"budget"},

    // GPUs
    {type:"GPU",brand:"NVIDIA",name:"GeForce RTX 4090",price:1599.99,vram:24,tdp:450,length:304,tier:"ultra"},
    {type:"GPU",brand:"NVIDIA",name:"GeForce RTX 4080",price:1199.99,vram:16,tdp:320,length:310,tier:"high"},
    {type:"GPU",brand:"AMD",name:"Radeon RX 7900 XTX",price:999.99,vram:24,tdp:355,length:287,tier:"high"},
    {type:"GPU",brand:"NVIDIA",name:"GeForce RTX 4070 Ti",price:799.99,vram:12,tdp:285,length:285,tier:"mid"},
    {type:"GPU",brand:"AMD",name:"Radeon RX 7800 XT",price:499.99,vram:16,tdp:263,length:267,tier:"mid"},

    // Storage
    {type:"Storage",brand:"Samsung",name:"990 Pro 2TB NVMe SSD",price:189.99,capacity:2000,interface:"M.2",tier:"high"},
    {type:"Storage",brand:"Western Digital",name:"Black SN850X 1TB",price:109.99,capacity:1000,interface:"M.2",tier:"high"},
    {type:"Storage",brand:"Samsung",name:"870 EVO 1TB SATA SSD",price:89.99,capacity:1000,interface:"SATA",tier:"mid"},

    // PSUs
    {type:"PSU",brand:"Corsair",name:"RM1000e 80+ Gold",price:179.99,wattage:1000,efficiency:"80+ Gold",tier:"high"},
    {type:"PSU",brand:"EVGA",name:"SuperNOVA 850 G6",price:139.99,wattage:850,efficiency:"80+ Gold",tier:"high"},
    {type:"PSU",brand:"Seasonic",name:"Focus GX-750",price:119.99,wattage:750,efficiency:"80+ Gold",tier:"mid"},
    {type:"PSU",brand:"Corsair",name:"CX650M",price:79.99,wattage:650,efficiency:"80+ Bronze",tier:"budget"},

    // Cases
    {type:"Case",brand:"Lian Li",name:"O11 Dynamic EVO",price:169.99,maxGPU:420,maxCooler:167,formFactor:"ATX",radiatorSupport:["360mm-top","360mm-side","360mm-bottom"]},
    {type:"Case",brand:"Fractal Design",name:"Torrent ATX",price:219.99,maxGPU:461,maxCooler:188,formFactor:"ATX",radiatorSupport:["360mm-top","360mm-front"]},
    {type:"Case",brand:"NZXT",name:"H510 Flow",price:89.99,maxGPU:381,maxCooler:165,formFactor:"ATX",radiatorSupport:["280mm-front"]},

    // Coolers
    {type:"Cooler",brand:"Noctua",name:"NH-D15 chromax.black",price:109.99,coolerType:"Air",height:165,tdpRating:220},
    {type:"Cooler",brand:"be quiet!",name:"Dark Rock Pro 4",price:89.99,coolerType:"Air",height:163,tdpRating:250},
    {type:"Cooler",brand:"Arctic",name:"Liquid Freezer II 360",price:119.99,coolerType:"AIO Liquid",tdpRating:300,radiatorSize:"360mm"}
];

// Make available globally
if (typeof window !== 'undefined') {
    window.pcComponents = components;
}

// For Node.js environments (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = components;
}
