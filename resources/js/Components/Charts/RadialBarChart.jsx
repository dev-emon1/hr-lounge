import React from 'react';
import Chart from 'react-apexcharts';

const RadialBarChart = () => {
    const chartOptions = {
        chart: {
            height: 350,
            type: 'radialBar'
        },
        series: [70],
        labels: ['Progress']
    };

    return (
        <div id="chart">
            <Chart
                options={chartOptions}
                series={chartOptions.series}
                type="radialBar"
                height={350}
            />
        </div>
    );
};

export default RadialBarChart;
