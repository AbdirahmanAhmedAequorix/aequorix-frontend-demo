# Aequorix UI (v2)

## Overview

Public-facing Aequorix UI (v2). Foundation for backend, scoring engine, and watermarking systems.

This repository contains the second version of the Aequorix user interface, designed to serve as the foundation for integrating backend services, the TrustScore scoring engine, and watermarking systems.

## Features

### Core Components

- **Modern Web Interface**: Mobile-optimized frontend with responsive design
- **TrustScore Integration**: Built-in support for TrustScore verification and display
- **Consent Management**: Blockchain-based consent gate functionality
- **Service Pages**: Comprehensive service information and watch functionality
- **API Ready**: Prepared for backend integration with RESTful endpoints

### Key Pages

- **index.html**: Main landing page
- **trustscore.html**: TrustScore verification interface
- **services.html**: Service information and offerings
- **watch.html**: Monitoring and watch functionality
- **consent-gate.html**: User consent management
- **blockchain-consent.html**: Blockchain-based consent verification

### Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js with Express.js
- **Styling**: Mobile-first responsive design
- **Dependencies**: jQuery, custom mobile components

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/aequorix-ui.git
   cd aequorix-ui
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - Frontend: http://localhost:3000
   - TrustScore: http://localhost:3000/trustscore.html
   - Services: http://localhost:3000/services.html

## Project Structure

```
aequorix-ui/
├── css/                    # Stylesheets
├── js/                     # JavaScript modules
├── images/                 # Image assets
├── index.html             # Main landing page
├── trustscore.html        # TrustScore interface
├── services.html          # Services page
├── watch.html             # Watch functionality
├── consent-gate.html      # Consent management
├── blockchain-consent.html # Blockchain consent
├── server.js              # Node.js server
├── package.json           # Dependencies
└── README.md              # This file
```

## API Endpoints

### TrustScore API
- `GET /api/trustscore/:tenantId` - Get TrustScore for tenant
- `GET /api/trustscore` - List available tenants
- `GET /api/health` - Health check

## Development

### Prerequisites
- Node.js 14+ 
- npm or yarn
- Modern web browser

### Running in Development
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

## Integration Roadmap

This UI foundation is designed to integrate with:

1. **Backend Services**: RESTful APIs for data management
2. **TrustScore Engine**: Real-time scoring and verification
3. **Watermarking Systems**: Content protection and verification
4. **Blockchain Integration**: Immutable consent and verification records
5. **Database Systems**: User data and analytics storage

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

Private repository - All rights reserved.

## Support

For technical support or questions, contact the Aequorix development team.

---

**Version**: 2.0  
**Last Updated**: July 2025  
**Status**: Ready for DB + TrustEngine integration

