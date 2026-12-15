// Demo catalog. Prices, ratings and stock levels are fictional.
const CATEGORIES = [
  { id: "cpu", label: "Processors" },
  { id: "gpu", label: "Graphics Cards" },
  { id: "motherboard", label: "Motherboards" },
  { id: "ram", label: "Memory" },
  { id: "storage", label: "Storage" },
  { id: "psu", label: "Power Supplies" },
  { id: "case", label: "Cases" },
  { id: "cooling", label: "Cooling" },
];

const PRODUCTS = [
  // Processors
  { id: "cpu-7800x3d", category: "cpu", brand: "AMD", name: "Ryzen 7 7800X3D", price: 369.0, oldPrice: 449.0, rating: 4.9, reviews: 2184, stock: 23,
    specs: ["8 cores / 16 threads", "Up to 5.0 GHz", "AM5 socket", "120 W TDP"],
    description: "A gaming-focused 8-core processor with 3D V-Cache for very high frame rates." },
  { id: "cpu-9700x", category: "cpu", brand: "AMD", name: "Ryzen 7 9700X", price: 329.0, rating: 4.7, reviews: 612, stock: 41,
    specs: ["8 cores / 16 threads", "Up to 5.5 GHz", "AM5 socket", "65 W TDP"],
    description: "An efficient all-rounder for gaming and content creation on the AM5 platform." },
  { id: "cpu-14600k", category: "cpu", brand: "Intel", name: "Core i5-14600K", price: 289.0, oldPrice: 319.0, rating: 4.6, reviews: 1320, stock: 35,
    specs: ["14 cores / 20 threads", "Up to 5.3 GHz", "LGA 1700 socket", "Unlocked"],
    description: "A strong mid-range chip with unlocked multiplier for overclocking." },
  { id: "cpu-14900k", category: "cpu", brand: "Intel", name: "Core i9-14900K", price: 549.0, rating: 4.5, reviews: 987, stock: 9,
    specs: ["24 cores / 32 threads", "Up to 6.0 GHz", "LGA 1700 socket", "Unlocked"],
    description: "A flagship desktop processor for heavy multitasking and demanding workloads." },

  // Graphics cards
  { id: "gpu-4070s", category: "gpu", brand: "NVIDIA", name: "GeForce RTX 4070 Super 12GB", price: 599.0, rating: 4.8, reviews: 1745, stock: 14,
    specs: ["12 GB GDDR6", "DLSS 3", "1440p high refresh", "220 W"],
    description: "A 1440p card with ray tracing and frame generation support." },
  { id: "gpu-4080s", category: "gpu", brand: "NVIDIA", name: "GeForce RTX 4080 Super 16GB", price: 999.0, oldPrice: 1099.0, rating: 4.8, reviews: 842, stock: 6,
    specs: ["16 GB GDDR6X", "DLSS 3", "4K gaming", "320 W"],
    description: "A high-end card for 4K gaming and GPU-accelerated creative work." },
  { id: "gpu-7800xt", category: "gpu", brand: "AMD", name: "Radeon RX 7800 XT 16GB", price: 479.0, oldPrice: 529.0, rating: 4.7, reviews: 1103, stock: 19,
    specs: ["16 GB GDDR6", "FSR 3", "1440p high refresh", "263 W"],
    description: "Plenty of video memory and strong 1440p performance for the price." },
  { id: "gpu-7600", category: "gpu", brand: "AMD", name: "Radeon RX 7600 8GB", price: 259.0, rating: 4.4, reviews: 756, stock: 52,
    specs: ["8 GB GDDR6", "FSR 3", "1080p gaming", "165 W"],
    description: "A budget-friendly card for smooth 1080p gaming." },

  // Motherboards
  { id: "mb-b650", category: "motherboard", brand: "MSI", name: "MAG B650 Tomahawk WiFi", price: 199.0, rating: 4.7, reviews: 934, stock: 27,
    specs: ["AM5 socket", "ATX", "DDR5", "Wi-Fi 6E, 2.5G LAN"],
    description: "A dependable AM5 board with solid power delivery and connectivity." },
  { id: "mb-x670e", category: "motherboard", brand: "ASUS", name: "ROG Strix X670E-E Gaming WiFi", price: 429.0, oldPrice: 479.0, rating: 4.6, reviews: 418, stock: 8,
    specs: ["AM5 socket", "ATX", "DDR5", "PCIe 5.0, Wi-Fi 6E"],
    description: "A feature-rich enthusiast board with PCIe 5.0 for graphics and storage." },
  { id: "mb-z790", category: "motherboard", brand: "Gigabyte", name: "Z790 Aorus Elite AX", price: 239.0, rating: 4.5, reviews: 689, stock: 31,
    specs: ["LGA 1700 socket", "ATX", "DDR5", "Wi-Fi 6E, 2.5G LAN"],
    description: "A well-equipped Intel board for 12th to 14th generation processors." },

  // Memory
  { id: "ram-vengeance-32", category: "ram", brand: "Corsair", name: "Vengeance DDR5 32GB (2x16) 6000 CL30", price: 109.0, oldPrice: 129.0, rating: 4.8, reviews: 2650, stock: 88,
    specs: ["32 GB (2 x 16 GB)", "DDR5-6000", "CL30", "XMP / EXPO"],
    description: "A fast, low-profile dual-channel kit that suits most modern builds." },
  { id: "ram-trident-64", category: "ram", brand: "G.Skill", name: "Trident Z5 RGB DDR5 64GB (2x32) 6000 CL30", price: 219.0, rating: 4.7, reviews: 540, stock: 22,
    specs: ["64 GB (2 x 32 GB)", "DDR5-6000", "CL30", "RGB lighting"],
    description: "High-capacity memory for creators, virtual machines and heavy multitasking." },
  { id: "ram-fury-16", category: "ram", brand: "Kingston", name: "Fury Beast DDR4 16GB (2x8) 3200 CL16", price: 44.0, rating: 4.6, reviews: 3980, stock: 140,
    specs: ["16 GB (2 x 8 GB)", "DDR4-3200", "CL16", "XMP"],
    description: "Reliable DDR4 memory for upgrades and budget builds." },

  // Storage
  { id: "ssd-990pro-2", category: "storage", brand: "Samsung", name: "990 Pro 2TB NVMe SSD", price: 169.0, oldPrice: 199.0, rating: 4.9, reviews: 4210, stock: 64,
    specs: ["2 TB", "PCIe 4.0 NVMe", "Up to 7,450 MB/s", "M.2 2280"],
    description: "A top-tier PCIe 4.0 drive for fast boot, load and transfer times." },
  { id: "ssd-sn850x-1", category: "storage", brand: "WD", name: "Black SN850X 1TB NVMe SSD", price: 89.0, rating: 4.8, reviews: 3105, stock: 73,
    specs: ["1 TB", "PCIe 4.0 NVMe", "Up to 7,300 MB/s", "M.2 2280"],
    description: "A fast gaming SSD with consistent performance under load." },
  { id: "hdd-barracuda-4", category: "storage", brand: "Seagate", name: "BarraCuda 4TB Hard Drive", price: 79.0, rating: 4.4, reviews: 1890, stock: 0,
    specs: ["4 TB", "SATA 6 Gb/s", "5,400 RPM", "3.5 inch"],
    description: "Affordable bulk storage for media libraries and backups." },

  // Power supplies
  { id: "psu-rm850x", category: "psu", brand: "Corsair", name: "RM850x 850W 80+ Gold", price: 139.0, rating: 4.8, reviews: 2240, stock: 37,
    specs: ["850 W", "80+ Gold", "Fully modular", "10-year warranty"],
    description: "A quiet, fully modular unit with headroom for high-end graphics cards." },
  { id: "psu-focus-750", category: "psu", brand: "Seasonic", name: "Focus GX-750 750W 80+ Gold", price: 109.0, oldPrice: 124.0, rating: 4.7, reviews: 1322, stock: 45,
    specs: ["750 W", "80+ Gold", "Fully modular", "10-year warranty"],
    description: "A compact and efficient power supply for mid-range builds." },

  // Cases
  { id: "case-h5flow", category: "case", brand: "NZXT", name: "H5 Flow Mid-Tower", price: 94.0, rating: 4.6, reviews: 1410, stock: 29,
    specs: ["Mid-tower ATX", "Tempered glass", "2 fans included", "GPU up to 365 mm"],
    description: "A clean, compact case with a perforated front panel for good airflow." },
  { id: "case-o11", category: "case", brand: "Lian Li", name: "O11 Dynamic EVO", price: 159.0, rating: 4.8, reviews: 1975, stock: 12,
    specs: ["Mid-tower ATX", "Dual-chamber", "Dual tempered glass", "Up to 10 fans"],
    description: "A showcase chassis with flexible layouts and room for custom cooling." },
  { id: "case-north", category: "case", brand: "Fractal Design", name: "North Charcoal Black", price: 139.0, oldPrice: 154.0, rating: 4.9, reviews: 1203, stock: 17,
    specs: ["Mid-tower ATX", "Walnut front panel", "2 fans included", "GPU up to 355 mm"],
    description: "A case with a real wood front that fits a living room as well as a desk." },

  // Cooling
  { id: "cool-nhd15", category: "cooling", brand: "Noctua", name: "NH-D15 chromax.black", price: 119.0, rating: 4.9, reviews: 3320, stock: 33,
    specs: ["Dual-tower air cooler", "2 x 140 mm fans", "AM5 / LGA 1700", "165 mm height"],
    description: "A near-silent dual-tower air cooler that rivals many liquid coolers." },
  { id: "cool-lf3-360", category: "cooling", brand: "Arctic", name: "Liquid Freezer III 360", price: 99.0, oldPrice: 119.0, rating: 4.8, reviews: 1540, stock: 26,
    specs: ["360 mm AIO", "3 x 120 mm fans", "AM5 / LGA 1700", "38 mm radiator"],
    description: "A thick-radiator liquid cooler with strong performance for the price." },
  { id: "cool-ak620", category: "cooling", brand: "DeepCool", name: "AK620 Dual-Tower", price: 59.0, rating: 4.7, reviews: 2110, stock: 58,
    specs: ["Dual-tower air cooler", "2 x 120 mm fans", "AM5 / LGA 1700", "160 mm height"],
    description: "A great-value air cooler that keeps high-end processors in check." },
];
