import { Card, CardContent, Typography } from "@mui/material";

export default function InfoBox({ info }) {
  if (info.error) {
    return (
      <Card
        sx={{
          maxWidth: 400,
          margin: "20px auto",
          backgroundColor: "#ffe6e6",
        }}
      >
        <CardContent>
          <Typography variant="h6" color="error" align="center">
            ❌ {info.error}
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      sx={{
        maxWidth: 400,
        margin: "20px auto",
        boxShadow: 3,
        borderRadius: 3,
      }}
    >
      <CardContent>
        <Typography variant="h5" gutterBottom align="center">
          {info.city}
        </Typography>
        <Typography variant="h6" align="center">
          🌤 {info.weather}
        </Typography>
        <Typography variant="body1" align="center">
          Temperature: {info.temp}°C
        </Typography>
        <Typography variant="body2" align="center">
          Min: {info.tempMin}°C | Max: {info.tempMax}°C
        </Typography>
        <Typography variant="body2" align="center">
          Feels Like: {info.feelsLike}°C
        </Typography>
        <Typography variant="body2" align="center">
          Humidity: {info.humidity}%
        </Typography>
      </CardContent>
    </Card>
  );
}