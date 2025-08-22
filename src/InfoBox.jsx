import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  let IMG_URL =
    "https://images.unsplash.com/photo-1580193769210-b8d1c049a7d9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={IMG_URL}
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component="span"
            >
              <p>Temperature = {info.temp} &deg;C</p>
              <p>Humidity = {info.feelsLike} &deg;C </p>
               <p>Humidity = {info.humidity}%</p>
              <p>Min Temp = {info.tempMin} &deg;C</p>
              <p>Max Temp = {info.tempMax} &deg;C</p>
              <p>
                The weather can be described as <i>{info.weather}</i>
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
