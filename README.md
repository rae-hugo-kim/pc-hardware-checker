# PC Hardware Compatibility Checker

A standalone HTML application for searching PC components and checking hardware compatibility.

## 🚀 Quick Start

**Just open the HTML file in any browser - no installation required!**

### Windows (WSL)
1. Open Windows File Explorer
2. Navigate to: `\\wsl.localhost\Debian\workspace\project1\`
3. Double-click `pc-builder.html`

### Linux/Mac
```bash
open pc-builder.html
# or
xdg-open pc-builder.html
```

### From WSL Terminal
```bash
explorer.exe pc-builder.html
```

## ✨ Features

### Search Components
- **Keyword Search**: Search by name or brand (e.g., "RTX 4090", "AMD")
- **Component Type**: Filter by CPU, GPU, RAM, Motherboard, etc.
- **Brand Search**: Find all components from specific manufacturers
- **Price Range**: Filter by budget ($min - $max)

### Build Your PC
- Add components to your build
- Automatic compatibility checking
- Real-time cost calculation
- Power consumption estimation
- Build data saved in browser

### Component Database
**34 Components Included:**
- 7 CPUs (AMD Ryzen 5000/7000, Intel 13th Gen)
- 6 Motherboards (AM4, AM5, LGA1700)
- 4 RAM Kits (DDR4/DDR5)
- 5 GPUs (NVIDIA RTX 40-series, AMD RX 7000)
- 3 Storage Drives (NVMe, SATA SSD)
- 4 Power Supplies (650W-1000W)
- 3 Cases
- 3 Coolers

## 🔍 Compatibility Checks

The app automatically validates:
- ✅ CPU ↔ Motherboard socket compatibility
- ✅ RAM type (DDR4/DDR5) compatibility
- ✅ GPU length vs case clearance
- ✅ Cooler height vs case clearance
- ✅ PSU wattage vs system power requirements
- ✅ Form factor compatibility

## 📱 No Installation Required

This is a **single HTML file** with everything embedded:
- All component data
- Full CSS styling
- Complete JavaScript functionality
- Works completely offline
- No server needed
- No dependencies
- Cross-platform compatible

## 💾 Data Persistence

Your build is automatically saved in your browser's LocalStorage, so you can close and reopen the page without losing your work.

## 🎯 Use Cases

- Plan a new PC build
- Check compatibility before purchasing
- Compare component prices
- Estimate power requirements
- Learn about PC components

## 🌐 Browser Compatibility

Works on all modern browsers:
- Chrome/Edge
- Firefox
- Safari
- Opera

## 📄 Technical Details

- **File Size**: ~40KB (single HTML file)
- **Components**: 34 real products with accurate specs
- **Storage**: Browser LocalStorage for build persistence
- **Styling**: Modern responsive CSS (mobile-friendly)
- **No external dependencies**

## 🛠️ Features Breakdown

### Home Page
- Component statistics dashboard
- Quick navigation

### Search Page
- 4 search modes with tabs
- Real-time filtering
- Detailed component specs display
- One-click add to build

### Build Page
- 8 component slots (CPU, Motherboard, RAM, GPU, Storage, PSU, Case, Cooler)
- Remove individual components
- Clear entire build
- Compatibility checker with error/warning/success indicators
- Total cost and power consumption summary

## 📊 Component Specifications

Each component includes:
- Brand and product name
- Market price (USD)
- Type-specific specs:
  - **CPU**: Socket, cores, threads, TDP
  - **Motherboard**: Socket, chipset, RAM type, form factor
  - **RAM**: Type (DDR4/DDR5), speed, capacity
  - **GPU**: VRAM, TDP, length
  - **Storage**: Capacity, interface (M.2/SATA)
  - **PSU**: Wattage, efficiency rating
  - **Case**: Max GPU length, max cooler height
  - **Cooler**: Type (Air/Liquid), TDP rating, height

## 🔄 Updates

To add more components, edit the `components` array in the JavaScript section of the HTML file.

## 📝 License

Open source - free to use and modify.

## 🤝 Contributing

This is a standalone educational project. Feel free to fork and customize!

---

**Note**: Prices and availability are approximate and for demonstration purposes. Always verify current prices and compatibility with retailers before purchasing.
