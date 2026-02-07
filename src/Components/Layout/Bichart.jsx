import * as React from 'react';
    import { LineChart } from '@mui/x-charts';
    import Stack from '@mui/material/Stack';
    import Typography from '@mui/material/Typography';

    const series = [
    { id: 'Series A', data: [20, 30, 25, 40, 30], label: '' },
    { id: 'Series B', data: [15, 25, 20, 35, 20], label: '' },
  { id: 'Series C', data: [10, 20, 15, 30, 25], label: '' },
];

export default function VisibilityOnChange() {
  const [hiddenItems, setHiddenItems] = React.useState([]);

  const visibleCount = series.length - hiddenItems.length;

  return (
    <Stack direction="column" spacing={0} width="320px " marginLeft="-38px">
      <LineChart
        series={series}
        height={180}
        slotProps={{
          legend: {
            toggleVisibilityOnClick: true,
          },
        }}
        initialHiddenItems={[{ type: 'line', seriesId: 'series-a' }]}
        onHiddenItemsChange={(newHiddenItems) => setHiddenItems(newHiddenItems)}
      />
      {/* <Typography variant="body2" textAlign="center">
        Visible series: {visibleCount} / {series.length}
      </Typography> */}
    </Stack>
  );
}
