define([
    'knockout',
    'ojs/ojlabel',
    'ojs/ojknockout',
    'ojs/ojchart',
], function (ko) {
    function DashboardViewModel() {
        const self = this;

        self.records = ko.observableArray([]);
        self.latestRecord = ko.observable();

        self.formatCurrency = (value) => {
            if (value == null) return '-';
            return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
        };

        self.formatDate = (dateStr) => {
            if (!dateStr) return '-';
            const date = new Date(dateStr);
            return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
        };

        // Pie chart: Current Exposure vs Remaining Exposure
        self.pieRemainingExposureSeries = ko.observableArray([]);
        self.pieRemainingExposureGroups = ko.observableArray(['Current Exposure', 'Remaining Exposure']);

        // Bar chart reserves vs exposure limit vs current exposure (latest snapshot)
        self.barSeries = ko.observableArray([]);
        self.barGroups = ko.observableArray(['Reserves', 'Exposure Limit', 'Current Exposure']);

        // Line chart series over time (for reserves, exposureLimit, currentExposure, avgRiskFactor)
        self.lineSeries = ko.observableArray([]);
        self.lineGroups = ko.observableArray([]);

        self.loadBankActivityRecords = async () => {
            try {
                const response = await fetch('http://localhost:8080/demo1/getBankActivityRecord');
                if (!response.ok) throw new Error('Failed to fetch bank activity records');

                const data = await response.json();
                if (data.length === 0) return;

                self.records(data);
                const latest = data[data.length - 1];
                self.latestRecord(latest);

                const expLimit = Number(latest.bankAssetsDto.exposureLimit) || 0;
                const currExp = Number(latest.bankAssetsDto.currentExposure) || 0;
                const reserves = Number(latest.bankAssetsDto.reserves) || 0;

                const remaining = expLimit - currExp;
                const remainingSafe = remaining > 0 ? remaining : 0;

                // Pie chart: Current Exposure vs Remaining Exposure
                self.pieRemainingExposureSeries([
                    {
                        name: 'Current Exposure',
                        items: [currExp]
                    },
                    {
                        name: 'Remaining Exposure',
                        items: [remainingSafe]
                    }
                ]);
                self.pieRemainingExposureGroups(['Current Exposure', 'Remaining Exposure']);

                // Bar chart latest reserves vs exposure limit vs current exposure
                self.barSeries([
                    {
                        name: 'Amount',
                        items: [reserves, expLimit, currExp]
                    }
                ]);
                self.barGroups(['Reserves', 'Exposure Limit', 'Current Exposure']);

                // Line chart
                const sortedData = data.slice().sort((a,b) => new Date(a.bankAssetsDto.lastUpdate) - new Date(b.bankAssetsDto.lastUpdate));
                const dates = sortedData.map(r => self.formatDate(r.bankAssetsDto.lastUpdate));

                const reservesSeries = sortedData.map(r => Number(r.bankAssetsDto.reserves) || 0);
                const exposureLimitSeries = sortedData.map(r => Number(r.bankAssetsDto.exposureLimit) || 0);
                const currentExposureSeries = sortedData.map(r => Number(r.bankAssetsDto.currentExposure) || 0);
                const avgRiskFactorSeries = sortedData.map(r => Number(r.bankAssetsDto.avgRiskFactor) || 0);

                self.lineGroups(dates);
                self.lineSeries([
                    { name: 'Reserves', items: reservesSeries },
                    { name: 'Exposure Limit', items: exposureLimitSeries },
                    { name: 'Current Exposure', items: currentExposureSeries },
                    { name: 'Avg Risk Factor', items: avgRiskFactorSeries }
                ]);

            } catch (err) {
                console.error(err);
            }
        };

        self.loadBankActivityRecords();
    }

    return DashboardViewModel;
});
