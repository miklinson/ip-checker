# IP Checker

A modern, client-side web application for checking IPv4 and IPv6 addresses, detecting bogon ranges, and fetching geolocation details from IPinfo.io.

## Features

- **IP Type Detection**: Automatically identifies whether an input is IPv4 or IPv6
- **Bogon Range Checking**: Determines if an IP address is in reserved/private ranges that shouldn't appear on the public internet
- **Geolocation Details**: For public IPs, fetches comprehensive information including:
  - Geographic location (city, region, country, continent)
  - Coordinates with map integration
  - Organization and ASN information
  - Timezone and postal code
  - Hostname (when available)
- **IPinfo.io Integration**: Optional API token support for enhanced data and higher rate limits
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Client-Side Only**: No backend required, all processing happens in your browser

## Demo

Visit the live demo: [https://YOUR-USERNAME.github.io/ip-checker/](https://YOUR-USERNAME.github.io/ip-checker/)

## Bogon Ranges

The application checks against comprehensive bogon ranges including:

### IPv4 Bogon Ranges
- Private networks (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16)
- Loopback addresses (127.0.0.0/8)
- Link-local addresses (169.254.0.0/16)
- Multicast (224.0.0.0/4)
- Reserved for future use (240.0.0.0/4)
- And more...

### IPv6 Bogon Ranges
- Loopback (::1/128)
- Link-local (fe80::/10)
- Unique local addresses (fc00::/7)
- Multicast (ff00::/8)
- Documentation prefix (2001:db8::/32)
- And more...

Reference: [ipinfo.io/bogon](https://ipinfo.io/bogon)

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR-USERNAME/ip-checker.git
cd ip-checker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## IPinfo.io API Token

While the app works without an API token, you can get better rate limits and more detailed information by signing up for a free account at [ipinfo.io/signup](https://ipinfo.io/signup).

To use your token:
1. Click "+ Add IPinfo.io API Token" in the app
2. Enter your token
3. Your token is only stored in memory and never sent anywhere except IPinfo.io

## Technology Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **IPinfo.io API** - IP geolocation data
- **GitHub Pages** - Hosting

## Deployment

This project is configured to automatically deploy to GitHub Pages when you push to the `main` branch.

### Setup GitHub Pages

1. Go to your repository settings
2. Navigate to "Pages" under "Code and automation"
3. Under "Source", select "GitHub Actions"
4. Push to the `main` branch to trigger deployment

The site will be available at `https://YOUR-USERNAME.github.io/ip-checker/`

## Local Development

The project uses Vite's fast HMR (Hot Module Replacement) for a smooth development experience.

```bash
# Start dev server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
ip-checker/
├── src/
│   ├── components/        # React components
│   │   ├── IPInput.jsx    # Input form component
│   │   └── ResultsDisplay.jsx  # Results display component
│   ├── utils/             # Utility functions
│   │   ├── ipValidator.js      # IP validation and detection
│   │   ├── bogonChecker.js     # Bogon range checking
│   │   └── ipinfoAPI.js        # IPinfo.io API integration
│   ├── App.jsx           # Main app component
│   ├── App.css
│   ├── index.css
│   └── main.jsx          # Entry point
├── public/               # Static assets
├── .github/
│   └── workflows/
│       └── deploy.yml    # GitHub Actions deployment
└── vite.config.js        # Vite configuration
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for any purpose.

## Acknowledgments

- [IPinfo.io](https://ipinfo.io) for providing IP geolocation data
- [ipinfo.io/bogon](https://ipinfo.io/bogon) for bogon range reference
- Built with [Vite](https://vitejs.dev) and [React](https://react.dev)

## Author

Your Name - [GitHub Profile](https://github.com/YOUR-USERNAME)
