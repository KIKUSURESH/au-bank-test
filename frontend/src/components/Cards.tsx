import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

interface CardData {
  title: string;
  value: number | string;
  color?: string;
}

interface CardsProps {
  data: CardData[];
}

export const Cards: React.FC<CardsProps> = ({ data }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {data.map((card, idx) => (
        <Card
          key={idx}
          sx={{
            backgroundColor: card.color || "primary.main",
            color: "#fff",
            boxShadow: 3,
          }}
        >
          <CardContent>
            <Typography variant="subtitle1" gutterBottom>
              {card.title}
            </Typography>
            <Typography variant="h5" fontWeight="bold">
              {card.value}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
