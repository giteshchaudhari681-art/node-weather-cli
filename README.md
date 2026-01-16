# Node Weather CLI

A simple Node.js command-line interface application that fetches weather data for a given city.

## Installation

1. Clone or download this repository.
2. Run `npm install` to install dependencies.

## Setup

You need an API key from [OpenWeatherMap](https://openweathermap.org/api). Sign up for a free account and get your API key.

Set the API key as an environment variable:

```bash
export OPENWEATHER_API_KEY=your_api_key_here
```

## Usage

Run the application with a city name:

```bash
npm start <city>
```

Or directly:

```bash
node index.js <city>
```

Example:

```bash
npm start London
```

This will display the current weather information for London, including temperature, description, humidity, and wind speed.

## Troubleshooting

- Ensure you have set the `OPENWEATHER_API_KEY` environment variable.
- Check your internet connection.
- Verify the city name is spelled correctly.