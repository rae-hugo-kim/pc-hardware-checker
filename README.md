# PC Hardware Compatibility Checker

A standalone HTML application for searching PC components and checking hardware compatibility.

🔗 **Live Demos**:
- **v0.1 (Stable)**: [https://rae-hugo-kim.github.io/pc-hardware-checker/](https://rae-hugo-kim.github.io/pc-hardware-checker/)
- **v0.2 (Test)**: Configure GitHub Pages to deploy from `test` branch

## 📦 Version Management

This project uses Git branches to manage multiple versions:

- **`main`**: Production deployment (v0.1 - stable version)
- **`test`**: Test deployment (v0.2 - new features)
- **`develop`**: Integration branch for all development work
- **`feature/v0.2`**: Version 0.2 development with enhanced features
- **Tag `v0.1`**: Initial release version

### Branch Strategy

```
main (production v0.1)
 │
test (testing v0.2) ← GitHub Pages can deploy this
 │
develop (integration)
 └─ feature/v0.2 (completed)
 └─ feature/v0.3 (future)
```

### Shared Components

- **`data/components.js`**: Shared component database used across all versions
- Add/update components here to reflect changes in all versions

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

### Version 0.2 (feature/v0.2 branch)
**Enhanced User Experience:**
- **Use Case Selection**: Start with your purpose (Gaming/Video Editing/Office)
- **Application Selection**: Choose specific games or software for tailored recommendations
- **Dropdown Component Selection**: Easy-to-use dropdown menus for each component
- **Real-time Compatibility Badges**: Instant feedback on component compatibility
- **Motherboard Layout Visualization**: See motherboard form factor and layout
- **Component Summary Table**: Track all selected components and total cost
- **Separated Database Page**: Browse all components independently

**Enhanced Compatibility Checks:**
- ✅ VRM quality validation for high-end CPUs
- ✅ Radiator mounting positions for liquid coolers
- ✅ Form factor compatibility (ATX/Micro-ATX/Mini-ITX)
- ✅ PSU wattage recommendations with headroom calculation
- ✅ Live compatibility feedback during component selection

### Version 0.1 (v0.1 tag - initial release)
**Classic Search & Build:**
- **Keyword Search**: Search by name or brand (e.g., "RTX 4090", "AMD")
- **Component Type**: Filter by CPU, GPU, RAM, Motherboard, etc.
- **Brand Search**: Find all components from specific manufacturers
- **Price Range**: Filter by budget ($min - $max)

**Build Your PC:**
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

### Adding Components
Edit `data/components.js` to add or update components. Changes will reflect across all versions.

### Development Workflow
1. **Create a feature branch** from `develop`:
   ```bash
   git checkout develop
   git checkout -b feature/v0.x
   ```

2. **Develop and test** your changes locally

3. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Feature: description"
   ```

4. **Merge to develop** when ready:
   ```bash
   git checkout develop
   git merge feature/v0.x
   ```

5. **Deploy chosen version to main**:
   ```bash
   git checkout main
   git merge develop  # or merge specific feature branch
   git push origin main
   ```

### Deploying to GitHub Pages

**Current Deployments:**
- **Production (v0.1)**: `main` branch → https://rae-hugo-kim.github.io/pc-hardware-checker/
- **Testing (v0.2)**: `test` branch → Configure in GitHub Pages settings

**To enable v0.2 test deployment:**
1. Go to GitHub repo → Settings → Pages
2. Under "Build and deployment" → Source: Deploy from a branch
3. Select branch: `test` and folder: `/ (root)`
4. Click Save
5. GitHub will deploy v0.2 to the same URL (or you can use GitHub Actions for multiple deployments)

**Note**: GitHub Pages typically deploys from one branch at a time. To test v0.2:
- Option 1: Temporarily switch Pages to deploy from `test` branch
- Option 2: Use different repositories for different versions
- Option 3: Keep both branches and switch Pages deployment source as needed

**To promote v0.2 to production:**
```bash
git checkout main
git merge test
git push origin main
```

## 📝 License

Open source - free to use and modify.

## 🤝 Contributing

This is a standalone educational project. Feel free to fork and customize!

---

**Note**: Prices and availability are approximate and for demonstration purposes. Always verify current prices and compatibility with retailers before purchasing.
