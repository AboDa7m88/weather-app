# Weather App — Project Plan

**Goal:** search for a city and see its current weather, using a real weather API. First project in the series that actually talks to a live external API instead of local or practice data. Angular + Bootstrap.

## What's on the page
- A search box to type a city name
- Current weather for that city: temperature, condition, maybe an icon
- A loading state while the request is in flight
- An error message if the city isn't found or the request fails

## How I'll organize it
- A service that handles the actual API call
- The component just asks the service for weather and displays whatever comes back
- Three states to handle on screen: loading, error, and success — not just success like the earlier projects

## Build order
- [x] Set up the project, Bootstrap, and the repo
- [ ] Pick a weather API and get an API key
- [ ] Weather service + HttpClient call
- [ ] Search input + basic layout
- [ ] Show the result (temperature, condition, city name)
- [ ] Handle loading state
- [ ] Handle error state (city not found, request failed)
- [ ] Styling pass

## To see the project
(https://weather-app-ashy-gamma-52.vercel.app/)
