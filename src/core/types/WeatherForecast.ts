export type WeatherForecast = {
    lat: number;
    lon: number;
    timezone: string;
    timezone_offset: number;
    current: CurrentWeather;
    minutely: MinutelyForecast[];
    hourly: HourlyForecast[];
    daily: DailyForecast[];
}

export type WeatherCondition = {
    id: number;
    main: string;
    description: string;
    icon: string;
};

export type CurrentWeather = {
    dt: number;
    sunrise: number;
    sunset: number;
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    dew_point: number;
    uvi: number;
    clouds: number;
    visibility: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust?: number;
    weather: WeatherCondition[];
};

export type MinutelyForecast = {
    dt: number;
    precipitation: number;
};

export type HourlyForecast = {
    dt: number;
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    dew_point: number;
    uvi: number;
    clouds: number;
    visibility: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust?: number;
    weather: WeatherCondition[];
    pop: number;
    snow?: {
        "1h": number;
    };
};

export type DailyTemperature = {
    day: number;
    min: number;
    max: number;
    night: number;
    eve: number;
    morn: number;
};

export type DailyFeelsLike = {
    day: number;
    night: number;
    eve: number;
    morn: number;
};

export type DailyForecast = {
    dt: number;
    sunrise: number;
    sunset: number;
    moonrise: number;
    moonset: number;
    moon_phase: number;
    summary: string;
    temp: DailyTemperature;
    feels_like: DailyFeelsLike;
    pressure: number;
    humidity: number;
    dew_point: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust?: number;
    weather: WeatherCondition[];
    clouds: number;
    pop: number;
    snow?: number;
    uvi: number;
};
