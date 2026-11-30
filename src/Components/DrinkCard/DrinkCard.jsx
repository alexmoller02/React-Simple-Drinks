import React from "react";
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import "./styles.css";

const DrinkCard = ({ id, drink, image }) => (
  <Card className="drink-card" component="li">
    <CardActionArea
      component={Link}
      to={`/drinks/${id}`}
      sx={{
        "&.Mui-focusVisible": {
          outline: "3px solid currentColor",
          outlineOffset: "-3px",
        },
      }}
    >
      <div className="drink-card-image">
        <CardMedia component="img" height="200" alt="" image={image} />
      </div>
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {drink}
        </Typography>
      </CardContent>
    </CardActionArea>
  </Card>
);

export default DrinkCard;