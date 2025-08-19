import React, { useState, useEffect } from "react";
import { Box, Modal, Typography, Button } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import Cards from "./Cards";

const Body = () => {
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [daysList, setDaysList] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    if (selectedMonth !== null && selectedYear !== null) {
      const totalDays = dayjs(`${selectedYear}-${selectedMonth + 1}-01`).daysInMonth();
      const daysArray = Array.from({ length: totalDays }, (_, i) =>
        dayjs(new Date(selectedYear, selectedMonth, i + 1))
      );
      setDaysList(daysArray);
    } else {
      setDaysList([]);
    }
  }, [selectedMonth, selectedYear]);

  const handleCardClick = (day) => {
    setSelectedDate(day);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const currentDayLong = dayjs().format("dddd, MMMM DD, YYYY");
  const currentTime = dayjs().format("hh:mm A");

  return (
    <Box sx={{ p: 2 }}>
      {/* Responsive Row: Current Date on Left, Pickers on Right */}
      <Box
        sx={{
          display: "flex",
          flexDirection: {sm: "row", md: "row" , xs: "column"},
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          gap: 2,
        }}
      >
        {/* Left Side: Current Day */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 500,
            fontSize: { xs: "1rem", md: "0.95rem", lg: "1.4rem" }, // Reduced at md
          }}
        >
          {currentDayLong}
        </Typography>

        {/* Right Side: Date Pickers */}
        <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                label="Select Month"
                views={["month"]}
                slotProps={{
                  textField: {
                    size: "small",
                    sx: {
                      width: { xs: 110, md: 95, lg: 160 }, // Reduced width at md
                      "& .MuiInputBase-input": {
                        fontSize: { xs: "0.8rem", md: "0.7rem", lg: "1.1rem" } // Reduced font at md
                      },
                      "& .MuiInputLabel-root": {
                        fontSize: { xs: "0.8rem", md: "0.7rem", lg: "1.1rem" }
                      }
                    }
                  }
                }}
                onChange={(date) => {
                  if (date) setSelectedMonth(date.month());
                }}
              />

              <DatePicker
                label="Select Year"
                views={["year"]}
                slotProps={{
                  textField: {
                    size: "small",
                    sx: {
                      width: { xs: 110, md: 95, lg: 160 },
                      "& .MuiInputBase-input": {
                        fontSize: { xs: "0.8rem", md: "0.7rem", lg: "1.1rem" }
                      },
                      "& .MuiInputLabel-root": {
                        fontSize: { xs: "0.8rem", md: "0.7rem", lg: "1.1rem" }
                      }
                    }
                  }
                }}
                onChange={(date) => {
                  if (date) setSelectedYear(date.year());
                }}
              />
            </DemoContainer>
          </LocalizationProvider>
        </Box>
      </Box>

      <Box sx={{ mt: 3, ml: 2 }}>
        <Cards items={daysList} onCardClick={handleCardClick} />
      </Box>

      <Modal open={open} onClose={handleClose} aria-labelledby="date-modal-title" aria-describedby="date-modal-description">
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
            minWidth: 300,
            textAlign: "center",
          }}
        >
          {selectedDate && (
            <>
              <Typography id="date-modal-title" variant="h6" component="h2" gutterBottom>
                Selected Date & Time
              </Typography>
              <Typography id="date-modal-description" sx={{ mt: 2, fontSize: "1.5rem" }}>
                {selectedDate.format("MMMM DD, YYYY")}
              </Typography>
              <Typography sx={{ mt: 1, fontSize: "1.2rem" }}>
                Current Time: {currentTime}
              </Typography>
              <Button variant="contained" sx={{ mt: 3 }} onClick={handleClose}>
                Close
              </Button>
            </>
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default Body;
