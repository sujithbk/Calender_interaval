import React from "react";
import { Grid, Card, Typography } from "@mui/material";
import dayjs from "dayjs"; // Ensure you import dayjs here

function Cards({ items, onCardClick }) {
  // Today's date string in YYYY-MM-DD
  const today = dayjs().format("YYYY-MM-DD");

  return (
    <Grid container spacing={2}>
      {items.map((day) => {
        const isSunday = day.format("dddd") === "Sunday";
        const isToday = day.format("YYYY-MM-DD") === today;

        return (
          <Grid
            item
            key={day.format("YYYY-MM-DD")}
            lg={1.7}
            md={3}
            sm={6}
            xs={12}
          >
            <Card
              sx={{
                minWidth: 100,
                minHeight: 140,
                cursor: "pointer",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: {
                  xs: 1,
                  sm: 1.7,
                  md: 2,
                  lg: 2.1,
                },
                ml: {
                  lg: 2,
                  sm: 1,
                  xs: 2,
                },
                backgroundColor: isSunday
                  ? "#ffeded"
                  : isToday
                  ? "#e0f7fa" // optional lighter bg for today, or "inherit"
                  : "inherit",
                border: isToday
                  ? "2px solid #00b4d8"
                  : "none", // add a border to highlight the current date
                boxShadow: isToday
                  ? "0 0 10px #00b4d8"
                  : undefined, // optional: glowing effect for today
              }}
              onClick={() => onCardClick(day)}
            >
              <Typography
                variant="h1"
                sx={{
                  color: isSunday
                    ? "black"
                    : isToday
                    ? "#00b4d8"
                    : "#89CFF0",
                  fontWeight: isToday ? "bold" : "normal",
                }}
              >
                {day.format("DD")}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "Roboto, sans-serif",
                  fontSize: {
                    xs: "1.2rem",
                    sm: "1rem",
                    md: "1.2rem",
                  },
                  color: isSunday ? "red" : "inherit",
                }}
              >
                {day.format("dddd")}
              </Typography>
              <Typography
                sx={{
                  color: isSunday ? "red" : "transparent",
                  fontWeight: "bold",
                  fontSize: "0.95rem",
                }}
              >
                Holiday
              </Typography>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}

export default Cards;
